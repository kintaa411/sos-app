import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

export default function Map() {
  const [position, setPosition] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude])
      },
      (err) => {
        setError("Unable to get your location")
      }
    )
  }, [])

  if (error) return <p style={{ color: 'red' }}>{error}</p>
  if (!position) return <p style={{ color: 'white' }}>Getting your location... 📍</p>

  return (
    <div>
      <MapContainer
        center={position}
        zoom={15}
        style={{ height: '400px', width: '100%', borderRadius: '16px' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>📍 You are here</Popup>
        </Marker>
      </MapContainer>

      
        <a href={`https://www.google.com/maps?q=${position[0]},${position[1]}`}
        target="_blank"
        rel="noreferrer"
      >
        <button className="gmaps-btn">
          🗺️ Open in Google Maps
        </button>
      </a>
    </div>
  )
}