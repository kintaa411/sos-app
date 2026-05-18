import Navbar from '../components/Navbar'
import SosButton from "../components/SOSButton";
import Map from '../components/Map'
import '../styles/home.css'

export default function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <div className="home-content">
        <SosButton />
      </div>
      <div className="map-container">
        <h2 className="map-title">📍 Your Location</h2>
        <Map />
      </div>
    </div>
  )
}