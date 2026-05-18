export default function EmergencyCard({ categorie, services, numbers, degree }) {
  let borderColor = '#27AE60'

  if (degree === 'Medium') borderColor = '#E67E22'
  if (degree === 'High') borderColor = '#E74C3C'
  if (degree === 'Critical') borderColor = '#C0392B'

  return (
    <div className="emergency-card" style={{ borderColor: borderColor }}>
      <h2 className="card-categorie">{categorie}</h2>
      <p className="card-degree">Degree : {degree}</p>

      <div className="card-services">
        {services.map((service, index) => (
          <div className="service-row" key={index}>
            <span className="service-name">{service}</span>
            <a href={`tel:${numbers[index]}`}>
              <button className="call-btn">
                📞 {numbers[index]}
              </button>
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}