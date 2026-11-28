import { Link } from 'react-router-dom'
import { materiPembelajaran } from '../data/materi'

function Materi() {
  return (
    <section className="materi-section">
      <div className="materi-heading">
        <div>
          <span className="eyebrow">PUSAT PEMBELAJARAN</span>
          <h2>Kenali Konsep Bruto, Tara, dan Netto</h2>
        </div>

        <p>
          Pelajari ketiga konsep dasar ini secara bertahap.
          Pahami pengertian, rumus, contoh perhitungan,
          hingga penerapannya dalam kehidupan sehari-hari.
        </p>
      </div>

      <div className="materi-intro-card">
        <div className="materi-intro-icon">📚</div>

        <div>
          <h3>Mulai Perjalanan Belajarmu</h3>
          <p>
            Ketiga konsep ini saling berkaitan. Pahami
            hubungan antara berat keseluruhan, berat
            kemasan, dan berat bersih agar kamu dapat
            menyelesaikan berbagai permasalahan dengan tepat.
          </p>
        </div>
      </div>

      <div className="materi-grid">
        {materiPembelajaran.map((item) => (
          <article className="materi-card" key={item.id}>
            <div className="card-top">
              <span>MODUL {item.nomor}</span>
              <span className="materi-icon">{item.simbol}</span>
            </div>

            <h3>{item.nama}</h3>

            <p>{item.pengertian}</p>

            <div className="materi-card-info">
              <span>✦ Konsep dasar</span>
              <span>✦ Rumus dan contoh</span>
              <span>✦ Penerapan sehari-hari</span>
            </div>

            <Link to={`/materi/${item.id}`}>
              Pelajari materi
              <span>→</span>
            </Link>
          </article>
        ))}
      </div>

      <div className="materi-bottom-note">
        <span>💡</span>
        <p>
          <strong>Tips belajar:</strong> Pelajari setiap konsep
          terlebih dahulu sebelum mengerjakan latihan soal.
          Jangan hanya menghafalkan rumus, tetapi pahami
          hubungan antara bruto, tara, dan netto.
        </p>
      </div>
    </section>
  )
}

export default Materi