import { useState } from 'react'
import EmergencyCard from './EmergencyCard'
import { createSignalement } from '../api'
import '../styles/form.css'

export default function DescriptionForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [degree, setDegree] = useState('Low')
  const [description, setDescription] = useState('')
  const [service, setService] = useState(null)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)

  async function handleRecommendation() {
    const text = description.toLowerCase()
    let recommendedService = null

    if (text.includes('fire') || text.includes('smoke') || text.includes('burn')) {
      recommendedService = {
        categorie: '🔥 Fire Emergency',
        services: ['Pompiers', 'Sécurité Civile'],
        numbers: ['18', '800 00 20 20'],
        degree: 'Critical'
      }
    } else if (
      text.includes('blood') ||
      text.includes('injury') ||
      text.includes('pain') ||
      text.includes('hospital')||
      text.includes('accident')
    ) {
      recommendedService = {
        categorie: '🏥 Medical Emergency',
        services: ['SAMU', 'Urgence 24', 'Hôpital Principal', 'Fann', 'Abass Ndao','Hopital Militaire De Ouakam','Hopital Grand De Mbour','Idrissa Pouye de Grand-Yoff','Hopital Psychiatriques de Thiaroye','Centre Anti-Poison','SOS Medecin','Urgences Hopital Thies','Urgences Hopital Saint-Louis'],
        numbers: ['1515', '339574747', '+221 33 839 50 50', '+221 33 869 18 18', '+221 33 821 33 37','33 820 54 14','+221 33 957 00 60','338694050','+221 33 879 80 80','818 00 15 15','33 889 15 15','33 939 57 67','33 938 24 00'],
        degree: 'High'
      }
    } else if (
      text.includes('attack') ||
      text.includes('danger') ||
      text.includes('weapon') ||
      text.includes('theft') ||
      text.includes('robbery')
    ) {
      recommendedService = {
        categorie: '🚔 Security Emergency',
        services: ['Police', 'Gendarme'],
        numbers: ['17', '+211 33 823 88 88'],
        degree: 'Critical'
      }
    } else if (
      text.includes('harassment') ||
      text.includes('violence') ||
      text.includes('abuse')
    ) {
      recommendedService = {
        categorie: '🆘 Violence & Harassment',
        services: ['Anti-Harassment', 'Numéro Vert', 'Police','Protection Civile'],
        numbers: ['800 00 50 50', '800 805 805', '17','+221 33 842 44 44'],
        degree: 'High'
      }
    } else {
      recommendedService = {
        categorie: '📞 General Emergency',
        services: ['SAMU', 'Police', 'Pompiers'],
        numbers: ['1515', '17', '18'],
        degree: degree
      }
    }

    setService(recommendedService)
    setError(null)
    setSent(false)

    
    try {
      await createSignalement({
        name,
        phone,
        address,
        degree: recommendedService.degree,
        description,
        categorie: recommendedService.categorie,
      })
      setSent(true)
      console.log('✅ Signalement envoyé au backend !')
    } catch (err) {
      setError('❌ Erreur envoi: ' + err.message)
      console.log('❌ Erreur:', err.message)
    }
  }

  return (
    <div className="form-container">
      <h2 className="form-title">Describe Your Emergency</h2>

      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          value={name}
          placeholder="Your name..."
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Phone Number</label>
        <input
          type="text"
          value={phone}
          placeholder="Your phone..."
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Address</label>
        <input
          type="text"
          value={address}
          placeholder="Your location..."
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Emergency Degree</label>
        <select value={degree} onChange={(e) => setDegree(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>

      <div className="form-group">
        <label>Describe your situation</label>
        <textarea
          placeholder="Describe your emergency... (ex: fire, attack, injury, harassment)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button className="analyze-btn" onClick={handleRecommendation}>
        🔍 Analyze Emergency
      </button>

      {sent && (
        <p style={{ color: '#27AE60', marginTop: '1rem', textAlign: 'center' }}>
          ✅ Signalement envoyé avec succès !
        </p>
      )}

      {error && (
        <p style={{ color: '#E74C3C', marginTop: '1rem', textAlign: 'center' }}>
          {error}
        </p>
      )}

      {service && (
        <EmergencyCard
          categorie={service.categorie}
          services={service.services}
          numbers={service.numbers}
          degree={service.degree}
        />
      )}
    </div>
  )
}