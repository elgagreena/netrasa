import { Link } from 'react-router-dom'
import { materiPembelajaran } from '../data/materi'

function Materi() {
  return (
    <section className="materi-section">
      <div className="materi-heading">
        <div>
          <span className="eyebrow">MATERI PEMBELAJARAN</span>
          <h2>Mulai dari tiga konsep dasar.</h2>
        </div>

        <p>
          Pelajari setiap konsep sebelum mencoba
          menyelesaikan permasalahan.
        </p>
      </div>

      <div className="materi-grid">
        {materiPembelajaran.map((item) => (
          <article className="materi-card" key={item.id}>
            <div className="card-top">
              <span>{item.nomor}</span>
              <span className="materi-icon">{item.simbol}</span>
            </div>

            <h3>{item.nama}</h3>
            <p>{item.pengertian}</p>

            <Link to={`/materi/${item.id}`}>
              Pelajari konsep <span>→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Materi