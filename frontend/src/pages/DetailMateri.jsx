import { Link, useParams } from 'react-router-dom'
import { materiPembelajaran } from '../data/materi'

function DetailMateri() {
  const { id } = useParams()

  const indexMateri = materiPembelajaran.findIndex(
    (item) => item.id === id
  )

  const materi = materiPembelajaran[indexMateri]

  if (!materi) {
    return (
      <section className="detail-materi">
        <h2>Materi tidak ditemukan.</h2>
        <Link to="/materi">Kembali ke Materi</Link>
      </section>
    )
  }

  const materiSebelumnya = materiPembelajaran[indexMateri - 1]
  const materiSelanjutnya = materiPembelajaran[indexMateri + 1]

  return (
    <section className="detail-materi">
      <div className="detail-header">
        <Link to="/materi" className="detail-back">
          ← Kembali ke daftar materi
        </Link>

        <span className="eyebrow">
          MODUL PEMBELAJARAN {materi.nomor}
        </span>

        <div className="detail-title">
          <span>{materi.simbol}</span>
          <div>
            <h1>Mengenal {materi.nama}</h1>
            <p>Konsep dasar bruto, tara, dan netto</p>
          </div>
        </div>

        <div className="detail-intro">
          {materi.pengantar}
        </div>
      </div>

      <div className="detail-content">
        <article className="detail-block">
          <span className="detail-number">01</span>
          <div>
            <h2>Pengertian {materi.nama}</h2>
            <p>{materi.pengertian}</p>
            <p>{materi.penjelasan}</p>
          </div>
        </article>

        <article className="detail-block">
          <span className="detail-number">02</span>
          <div>
            <h2>Karakteristik</h2>
            <ul className="detail-list">
              {materi.karakteristik.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className="detail-block">
          <span className="detail-number">03</span>
          <div>
            <h2>Rumus {materi.nama}</h2>

            <div className="formula-main">
              <span>RUMUS UTAMA</span>
              <h3>{materi.rumus}</h3>
            </div>

            <div className="formula-list">
              <h3>Rumus yang Berkaitan</h3>
              {materi.rumusTambahan.map((rumus, index) => (
                <div key={index}>{rumus}</div>
              ))}
            </div>
          </div>
        </article>

        <article className="detail-block">
          <span className="detail-number">04</span>
          <div>
            <h2>Contoh dalam Kehidupan Sehari-hari</h2>
            <div className="application-card">
              <span>CONTOH PENERAPAN</span>
              <p>{materi.contoh}</p>
            </div>
          </div>
        </article>

        <article className="detail-block">
          <span className="detail-number">05</span>
          <div>
            <h2>Contoh Soal dan Penyelesaian</h2>

            <div className="example-card">
              <span className="example-label">SOAL</span>
              <p>{materi.contohPerhitungan.soal}</p>

              <h3>Diketahui</h3>
              <ul>
                {materi.contohPerhitungan.diketahui.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>

              <h3>Ditanya</h3>
              <p>{materi.contohPerhitungan.ditanya}</p>

              <h3>Penyelesaian</h3>
              <div className="calculation-steps">
                {materi.contohPerhitungan.penyelesaian.map(
                  (item, index) => (
                    <p key={index}>{item}</p>
                  )
                )}
              </div>

              <div className="answer-box">
                {materi.contohPerhitungan.jawaban}
              </div>
            </div>
          </div>
        </article>

        {materi.persentase && (
          <article className="detail-block">
            <span className="detail-number">06</span>
            <div>
              <h2>Perhitungan Persentase Tara</h2>

              <div className="example-card">
                <span className="example-label">
                  CONTOH SOAL PERSENTASE
                </span>

                <p>{materi.persentase.soal}</p>

                <h3>Diketahui</h3>
                <ul>
                  {materi.persentase.diketahui.map(
                    (item, index) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>

                <h3>Ditanya</h3>
                <p>{materi.persentase.ditanya}</p>

                <h3>Penyelesaian</h3>
                <div className="calculation-steps">
                  {materi.persentase.penyelesaian.map(
                    (item, index) => (
                      <p key={index}>{item}</p>
                    )
                  )}
                </div>

                <div className="answer-box">
                  {materi.persentase.jawaban}
                </div>
              </div>
            </div>
          </article>
        )}

        <article className="detail-block">
          <span className="detail-number">
            {materi.persentase ? '07' : '06'}
          </span>
          <div>
            <h2>Penerapan dalam Kehidupan</h2>
            <ul className="detail-list">
              {materi.penerapan.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className="detail-block">
          <span className="detail-number">
            {materi.persentase ? '08' : '07'}
          </span>
          <div>
            <h2>Kesalahan yang Perlu Dihindari</h2>
            <ul className="mistake-list">
              {materi.kesalahanUmum.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <div className="summary-card">
          <span>✦ RANGKUMAN MATERI</span>
          <h2>Ingat Konsep Utamanya!</h2>
          <p>{materi.ringkasan}</p>
        </div>
      </div>

      <div className="detail-navigation">
        {materiSebelumnya ? (
          <Link
            to={`/materi/${materiSebelumnya.id}`}
            className="detail-nav-link"
          >
            ← {materiSebelumnya.nama}
          </Link>
        ) : (
          <span />
        )}

        {materiSelanjutnya ? (
          <Link
            to={`/materi/${materiSelanjutnya.id}`}
            className="detail-nav-link next"
          >
            {materiSelanjutnya.nama} →
          </Link>
        ) : (
          <Link to="/latihan" className="detail-nav-link next">
            Mulai Latihan →
          </Link>
        )}
      </div>

      <div className="detail-practice">
        <div>
          <span>SUDAH MEMAHAMI MATERI?</span>
          <h2>Uji pemahamanmu melalui latihan soal.</h2>
        </div>

        <Link to="/latihan" className="primary-button">
          Kerjakan Latihan →
        </Link>
      </div>
      <div className="detail-navigasi-belajar">
  <h3>Sudah Memahami Materinya?</h3>
  <p>
    Lanjutkan proses belajarmu dengan mengembangkan kemampuan
    literasi matematis atau menguji pemahaman melalui latihan.
  </p>

  <div className="detail-navigasi-actions">
    <Link to="/literasi" className="btn-literasi">
      Literasi Matematis
    </Link>

    <Link to="/latihan" className="btn-latihan">
      Latihan Mandiri
    </Link>
  </div>
</div>
    </section>
  )
}

export default DetailMateri