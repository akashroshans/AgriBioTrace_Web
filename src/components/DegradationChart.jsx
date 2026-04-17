import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'

function DegradationChart({ degradation }) {
  const safeValue = Math.max(0, Math.min(100, Number(degradation) || 0))
  const chartData = [
    { name: 'Degraded', value: safeValue },
    { name: 'Remaining', value: 100 - safeValue },
  ]

  return (
    <div className="relative h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={chartData} dataKey="value" innerRadius={60} outerRadius={85} startAngle={90} endAngle={-270} stroke="none" isAnimationActive>
            <Cell fill="#22c55e" />
            <Cell fill="#d1fae5" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-emerald-700">{safeValue.toFixed(1)}%</span>
      </div>
    </div>
  )
}

export default DegradationChart
