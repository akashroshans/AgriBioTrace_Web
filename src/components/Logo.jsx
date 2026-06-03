// Brand mark — a sprout glyph in a gradient tile + the AgriBioTrace wordmark.
function Logo({ isDark = false, withText = true, size = 'md' }) {
  const tile = size === 'lg' ? 'h-11 w-11' : size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'
  const text = size === 'lg' ? 'text-2xl' : 'text-xl'

  return (
    <div className="flex items-center gap-2.5">
      <span className={`grid ${tile} place-items-center rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 shadow-md`}>
        <svg viewBox="0 0 24 24" fill="none" className="h-3/5 w-3/5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21V11" />
          <path d="M12 11C12 7.5 9.5 5 6 5c0 3.5 2.5 6 6 6Z" />
          <path d="M12 11c0-3 2.2-5 5.5-5 0 3-2.2 5-5.5 5Z" />
        </svg>
      </span>
      {withText && (
        <span className={`${text} font-black leading-none tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>
          Agri<span className="text-emerald-600">BioTrace</span>
        </span>
      )}
    </div>
  )
}

export default Logo
