import { Link, useParams } from 'react-router-dom'
import { materiPembelajaran } from '../data/materi'

function DetailMateri() {
  const { id } = useParams()

  const materi = materiPembelajaran.find(
    (item) => item.id === id
  )

  if (!materi) {
    return (
      <section className="detail-materi">
        <h2>Materi tidak ditemukan.</h2>
        <Link to="/materi">Kembali ke Materi</Link>
      </section>
    )
  }

  return (
    <section className="detail-materi">
      <span className="eyebrow">
        MATERI {materi.nomor}
      </span>

      <h1>
        {materi.simbol} Mengenal {materi.nama}
      </h1>

      <p>{materi.pengertian}</p>

      <div className="contoh-materi">
        <h3>Contoh dalam Kehidupan Sehari-hari</h3>
        <p>{materi.contoh}</p>
      </div>

      <div className="rumus-materi">
        <h3>Rumus</h3>
        <h2>{materi.rumus}</h2>
      </div>

      <div
        className="detail-actions"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '16px',
          marginTop: '28px'
        }}
      >
        <Link
          to="/materi"
          className="secondary-button"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px 20px',
            textDecoration: 'none'
          }}
        >
          ← Kembali ke Materi
        </Link>

        <Link
          to="/latihan"
          className="primary-button"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px 20px',
            textDecoration: 'none'
          }}
        >
          Mulai Latihan →
        </Link>
      </div>
    </section>
  )
}

export default DetailMateri