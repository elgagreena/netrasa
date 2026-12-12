import { useState } from 'react'

function Beranda() {
  const [bruto, setBruto] = useState(550)
  const [tara, setTara] = useState(50)

  const netto = bruto - tara

  const handleBrutoChange = (e) => {
    const nilai = Number(e.target.value)
    setBruto(nilai)

    if (tara > nilai) {
      setTara(nilai)
    }
  }

  const resetSimulasi = () => {
    setBruto(550)
    setTara(50)
  }

  return (
    <>
      {/* HERO */}
      <section className="hero" id="beranda">
        <div className="hero-content">
          <div className="badge">
            PLATFORM BELAJAR MATEMATIKA
          </div>

          <h1>
            Belajar Matematika,
            <br />
            <span>Lebih Dekat</span> dengan
            <br />
            Kehidupan Sehari-hari.
          </h1>

          <p>
            Kenali konsep Bruto, Tara, dan Netto melalui
            situasi nyata, eksplorasi, serta latihan
            literasi matematis yang interaktif.
          </p>

          <div className="hero-actions">
            <a
              href="/materi"
              className="primary-button"
              style={{
                background: '#c76d91',
                color: '#ffffff',
                border: '1px solid #c76d91'
              }}
            >
              Mulai Belajar
            </a>

            <a
              href="#simulasi"
              className="secondary-button"
              style={{
                background: '#fff0f5',
                color: '#b85d81',
                border: '1px solid #f5d5e1'
              }}
            >
              Coba Simulasi
            </a>

            <a
              href="https://drive.google.com/uc?export=download&id=1es5Och1pPnCJLlJCYQEGJdJkaG1gqZrq"
              className="secondary-button"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#ffffff',
                color: '#b85d81',
                border: '1px solid #dba0b7'
              }}
            >
              Download Aplikasi
            </a>
          </div>

          <div className="hero-note">
            <span>âœ“</span> Belajar bertahap dan interaktif
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-label">
              KONSEP NETRASA
            </div>

            <div className="hero-konsep">
              <div className="hero-konsep-icon">Timbangan</div>
              <h3>Bruto, Tara, dan Netto</h3>
              <p>
                Memahami berat keseluruhan,
                berat kemasan, dan berat bersih.
              </p>
              <div className="hero-rumus">
                Bruto = Netto + Tara
              </div>
            </div>
          </div>

          <div className="floating-note">
            <span>Ide:</span>
            <div>
              <strong>Belajar dari sekitar</strong>
              <small>
                Matematika ada di kehidupan kita.
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* SIMULASI INTERAKTIF */}
      <section className="simulasi-section" id="simulasi">
        <div className="section-heading">
          <span className="eyebrow">
            COBA DAN EKSPLORASI
          </span>

          <h2>Yuk, Coba Simulasinya!</h2>

          <p>
            Atur berat barang dan kemasannya untuk
            mengetahui hasil netto secara langsung.
          </p>
        </div>

        <div className="simulasi-card">
          <div className="simulasi-visual">
            <div className="simulasi-label">
              ILUSTRASI BERAT BARANG
            </div>

            <div
              className="simulasi-box"
              key={bruto + '-' + tara}
            >
              <div className="simulasi-box-top">
                Barang
              </div>

              <div className="simulasi-box-body">
                <span>NETTO</span>
                <strong>{netto} g</strong>
              </div>
            </div>

            <div className="simulasi-scale">
              <span>BERAT BRUTO</span>
              <strong>{bruto} g</strong>
            </div>
          </div>

          <div className="simulasi-controls">
            <div className="simulasi-control">
              <div className="simulasi-control-heading">
                <label htmlFor="bruto">
                  Berat Bruto
                </label>
                <strong>{bruto} g</strong>
              </div>

              <input
                id="bruto"
                type="range"
                min="100"
                max="1000"
                step="10"
                value={bruto}
                onChange={handleBrutoChange}
              />

              <small>
                Berat keseluruhan barang dan kemasan.
              </small>
            </div>

            <div className="simulasi-control">
              <div className="simulasi-control-heading">
                <label htmlFor="tara">
                  Berat Tara
                </label>
                <strong>{tara} g</strong>
              </div>

              <input
                id="tara"
                type="range"
                min="0"
                max={bruto}
                step="10"
                value={tara}
                onChange={(e) => setTara(Number(e.target.value))}
              />

              <small>
                Berat kemasan atau pembungkus barang.
              </small>
            </div>

            <div className="simulasi-result">
              <span>HASIL PERHITUNGAN NETTO</span>

              <strong>{netto} gram</strong>

              <p>
                Netto = Bruto - Tara
                <br />
                {bruto} - {tara} = {netto} gram
              </p>
            </div>

            <button
              type="button"
              className="simulasi-reset"
              onClick={resetSimulasi}
            >
              Kembalikan Nilai Awal
            </button>
          </div>
        </div>
      </section>

      {/* TENTANG NETRASA */}
      <section className="intro" id="tentang">
        <div className="section-heading">
          <span className="eyebrow">
            MENGENAL NETRASA
          </span>

          <h2>Matematika bukan sekadar angka.</h2>

          <p>
            Melalui NETRASA, kamu diajak memahami konsep
            matematika dengan menghubungkannya pada
            benda dan peristiwa di kehidupan sehari-hari.
          </p>
        </div>
      </section>
    </>
  )
}

export default Beranda
