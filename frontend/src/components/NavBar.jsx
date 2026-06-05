const NAV_ITEMS = [
  { label: '地图探索', href: '#' },
  { label: '历史脉络', href: '#' },
  { label: '美食志', href: '#' },
  { label: '民俗记', href: '#' },
]

export default function NavBar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-8 py-4
                 bg-[#1a0a02]/80 backdrop-blur-lg shadow-lg shadow-black/30
                 border-b border-gold/20"
    >
      {/* Logo */}
      <h1
        className="text-3xl font-bold tracking-[0.3em] text-gold drop-shadow-[0_0_12px_rgba(200,160,96,0.3)]"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        龙城志
      </h1>

      {/* 右侧导航 */}
      <ul className="flex items-center gap-2">
        {NAV_ITEMS.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="relative px-5 py-2 text-sm tracking-wider text-paper/80
                         hover:text-gold transition-all duration-300
                         after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
                         after:w-0 after:h-px after:bg-gold
                         after:transition-all after:duration-300
                         hover:after:w-3/4"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
