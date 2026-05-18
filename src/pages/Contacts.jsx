import Navbar from '../components/Navbar'
import EmergencyCard from '../components/EmergencyCard'
import '../styles/contacts.css'

export default function Contacts() {
  return (
    <div className="contacts-page">
      <Navbar />
      <div className="contacts-content">
        <h1 className="contacts-title">Emergency Contacts</h1>

        <EmergencyCard
          categorie="🚔 Security"
          services={['Police', 'Gendarme']}
          numbers={['17', '800 00 20 20']}
          degree="Critical"
        />

        <EmergencyCard
          categorie="🏥 Medical"
          services={['SAMU', 'Urgence 24', 'Hôpital Principal', 'Fann', 'Abass Ndao','Hopital Militaire De Ouakam','Hopital Grand De Mbour','Idrissa Pouye de Grand-Yoff','Hopital Psychiatriques de Thiaroye','Centre Anti-Poison','SOS Medecin','Urgences Hopital Thies','Urgences Hopital Saint-Louis']}
          numbers={['15', '339574747', '+221 33 839 50 02', '+221 33 869 18 18', '+221 33 821 33 37', '33 820 54 14','+221 33 957 00 60','338694050','+221 33 879 80 80','818 00 15 15','33 889 15 15','33 939 57 67','33 938 24 00']}
          degree="High"
        />

        <EmergencyCard
          categorie="🔥 Fire"
          services={['Pompiers', 'Sécurité Civile']}
          numbers={['18', '800 00 20 20']}
          degree="Critical"
        />

        <EmergencyCard
          categorie="🆘 Violence & Harassment"
          services={['Anti-Harassment', 'Numéro Vert', 'Police']}
          numbers={['800 00 00 00', '116', '17']}
          degree="High"
        />
      </div>
    </div>
  )
}