// Live link to the AGRI robot. The robot (ESP32) serves a WebSocket at ws://<ip>/ws that both
// streams telemetry (every ~1 s) and accepts commands. We send {cmd:'sample'} to force an
// immediate fresh reading, then resolve with the first telemetry frame we receive.
//
// NOTE: the robot speaks ws:// (not wss://). Serve this dashboard over http (e.g. `npm run dev`)
// or the browser will block the connection as mixed content. Robot + laptop must be on the same
// network (robot in STA mode on your hotspot, or your laptop joined to the robot's AGRI-Robot AP).
export function fetchRobotSample(robotIp, { timeoutMs = 6000 } = {}) {
  return new Promise((resolve, reject) => {
    const ip = String(robotIp || '').trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '')
    if (!ip) {
      reject(new Error('Enter the robot IP first (shown on its serial monitor).'))
      return
    }

    let ws
    let done = false
    const finish = (ok, value) => {
      if (done) return
      done = true
      clearTimeout(timer)
      try { if (ws) ws.close() } catch { /* ignore */ }
      ok ? resolve(value) : reject(value)
    }

    const timer = setTimeout(
      () => finish(false, new Error(`No response from robot at ${ip}. Same Wi-Fi? Correct IP?`)),
      timeoutMs,
    )

    try {
      ws = new WebSocket(`ws://${ip}/ws`)
    } catch {
      finish(false, new Error('Invalid robot address.'))
      return
    }

    ws.onopen = () => {
      try { ws.send(JSON.stringify({ cmd: 'sample' })) } catch { /* ignore */ }
    }
    ws.onerror = () => finish(false, new Error(`Could not reach the robot at ${ip}. Same Wi-Fi?`))
    ws.onmessage = (ev) => {
      let m
      try { m = JSON.parse(ev.data) } catch { return }
      // Only telemetry frames carry sensor fields; ignore anything else.
      if (typeof m.moisture !== 'number' && typeof m.temp !== 'number') return
      finish(true, {
        moisture: typeof m.moisture === 'number' && m.moisture >= 0 ? m.moisture : null,
        temperature: typeof m.temp === 'number' && m.temp > -100 ? Number(m.temp.toFixed(1)) : null,
        ph: typeof m.ph === 'number' && m.ph >= 0 ? Number(m.ph.toFixed(2)) : null,
        lat: typeof m.lat === 'number' ? m.lat : null,
        lng: typeof m.lng === 'number' ? m.lng : null,
        sats: typeof m.sats === 'number' ? m.sats : 0,
      })
    }
  })
}
