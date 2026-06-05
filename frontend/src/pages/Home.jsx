import NavBar from '../components/NavBar'
import MapView from '../components/MapView'

export default function Home() {
  return (
    <div className="w-full h-full flex flex-col">
      <NavBar />
      <div className="flex-1">
        <MapView />
      </div>
    </div>
  )
}
