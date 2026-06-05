import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE = 'http://localhost:8000'

export default function usePois(categories = []) {
  const [pois, setPois] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchPois() {
      setLoading(true)
      setError(null)
      try {
        const params = {}
        if (categories.length > 0) {
          params.category = categories.join(',')
        }
        const res = await axios.get(`${API_BASE}/api/pois`, { params })
        if (!cancelled) {
          setPois(res.data)
        }
      } catch (err) {
        console.error('获取 POI 数据失败:', err.message || err)
        if (!cancelled) {
          setError(err.message || '请求失败')
          setPois([])
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchPois()
    return () => { cancelled = true }
  }, [categories.join(',')])

  return { pois, loading, error }
}
