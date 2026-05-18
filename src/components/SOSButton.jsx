import { useNavigate } from 'react-router-dom'

export default function SOSButton() {
  const navigate = useNavigate()

  return (
    <div className="sos-container">
      <div className="sos-emoji" onClick={() => navigate('/emergency')}>
        🆘
      </div>
      <h1 className="sos-title">SOS Sénégal</h1>
      <p className="sos-intro">Press for emergency assistance</p>
      <div className="sos-badge">
        <div className="sos-dot"></div>
        Service actif 24h/24 · 7j/7
      </div>
    </div>
  )
}