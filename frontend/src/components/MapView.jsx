import { useState, useMemo, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import usePois from '../hooks/usePois'
import LayerPanel from './LayerPanel'

// 不同 category 的 marker 样式
const MARKER_STYLES = {
  hist: {
    bg: '#8b3a0a',
    text: '#f5edd8',
    labelBg: '#5c2606',
  },
  food: {
    bg: '#1b4332',
    text: '#f5edd8',
    labelBg: '#0d2818',
  },
  folk: {
    bg: '#c8a060',
    text: '#1a0a02',
    labelBg: '#a07840',
  },
}

const CATEGORY_LABELS = {
  hist: '历史古迹',
  food: '美食',
  folk: '民俗',
}

// 创建自定义 DivIcon - 带地名标签的圆形标记
function createIcon(category, name) {
  const style = MARKER_STYLES[category] || MARKER_STYLES.hist
  return L.divIcon({
    className: 'poi-marker',
    html: `
      <div class="poi-marker-wrap">
        <div class="poi-dot" style="
          background:${style.bg};
          border:2px solid ${style.bg};
          box-shadow:0 0 10px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.3);
          cursor:pointer;
        "></div>
        <span class="poi-label" style="
          background:${style.labelBg};
          color:${style.text};
        ">${name}</span>
      </div>`,
    iconSize: [80, 44],
    iconAnchor: [40, 44],
    popupAnchor: [0, -44],
  })
}

// 地图事件监听 - 点击空白关闭 popup
function MapEventHandler() {
  const map = useMapEvents({
    click() {
      map.closePopup()
    },
  })
  return null
}

export default function MapView() {
  const [activeLayers, setActiveLayers] = useState(['hist', 'food', 'folk'])

  const { pois } = usePois(activeLayers)

  const poisByCategory = useMemo(() => {
    const map = { hist: [], food: [], folk: [] }
    pois.forEach((p) => {
      if (map[p.category]) map[p.category].push(p)
    })
    return map
  }, [pois])

  const toggleLayer = (key) => {
    setActiveLayers((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={[37.87, 112.55]}
        zoom={12}
        className="w-full h-full z-0"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapEventHandler />

        {activeLayers.map((cat) =>
          poisByCategory[cat]?.map((poi) => (
            <Marker
              key={poi.id}
              position={[poi.lat, poi.lng]}
              icon={createIcon(poi.category, poi.name)}
            >
              <Popup
                className="poi-popup"
                maxWidth={260}
                minWidth={240}
                closeButton={true}
                autoPan={true}
              >
                <div className="poi-popup-card" style={{ fontFamily: 'var(--font-serif)' }}>
                  {/* 顶部标签行 */}
                  <div className="poi-popup-tags">
                    <span className="poi-popup-category">
                      {CATEGORY_LABELS[poi.category] || poi.category}
                    </span>
                    {poi.dynasty && (
                      <span className="poi-popup-dynasty">{poi.dynasty}</span>
                    )}
                  </div>

                  {/* 名称 */}
                  <h3 className="poi-popup-name">{poi.name}</h3>

                  {/* 分割线 */}
                  <div className="poi-popup-divider" />

                  {/* 简介 */}
                  <p className="poi-popup-summary">{poi.summary}</p>
                </div>
              </Popup>
            </Marker>
          ))
        )}
      </MapContainer>

      <LayerPanel activeLayers={activeLayers} onToggle={toggleLayer} />
    </div>
  )
}
