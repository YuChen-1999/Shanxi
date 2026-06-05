const LAYERS = [
  { key: 'hist', label: '历史古迹', color: '#8b3a0a', glow: 'rgba(139,58,10,0.6)' },
  { key: 'food', label: '美食', color: '#2d6a4f', glow: 'rgba(45,106,79,0.6)' },
  { key: 'folk', label: '民俗', color: '#c8a060', glow: 'rgba(200,160,96,0.6)' },
]

export default function LayerPanel({ activeLayers, onToggle }) {
  return (
    <div className="absolute bottom-6 left-4 z-[800] bg-[#1a0a02]/90 backdrop-blur-lg
                    rounded-2xl shadow-xl shadow-black/30 border border-gold/20
                    p-1.5 flex flex-col gap-0">
      {LAYERS.map((layer, i) => {
        const active = activeLayers.includes(layer.key)
        return (
          <button
            key={layer.key}
            onClick={() => onToggle(layer.key)}
            className={`group flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
                        transition-all duration-300
                        ${active
                          ? 'bg-white/5 text-paper shadow-[0_0_12px_var(--glow)]'
                          : 'text-gold/35 hover:text-gold/70 hover:bg-white/[0.03]'
                        }
                        ${i < LAYERS.length - 1 ? 'border-b border-gold/10' : ''}`}
            style={{
              fontFamily: 'var(--font-serif)',
              '--glow': layer.glow,
            }}
          >
            <span
              className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0 transition-all duration-300"
              style={{
                backgroundColor: layer.color,
                opacity: active ? 1 : 0.4,
                boxShadow: active ? `0 0 8px ${layer.glow}` : 'none',
              }}
            />
            <span className="tracking-wider">{layer.label}</span>
            {active && (
              <span className="ml-auto text-xs text-gold/50 tracking-widest">ON</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
