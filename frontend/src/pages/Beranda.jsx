function Beranda() {
  return (
    <>
      <section className="hero" id="beranda">
        <div className="hero-content">
          <div className="badge">
            ✦ PLATFORM BELAJAR MATEMATIKA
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
            <a href="/materi" className="primary-button">
              Mulai Belajar <span>→</span>
            </a>

            <a href="#tentang" className="secondary-button">
              Kenali NETRASA
            </a>
          </div>

          <div className="hero-note">
            <span>✓</span> Belajar bertahap dan interaktif
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-label">
              KENALI KONSEPNYA
            </div>

            <div className="package-illustration">
              <div className="package-top">📦</div>

              <div className="package-body">
                <span>NETTO</span>
                <strong>500 g</strong>
              </div>
            </div>

            <div className="weight-info">
              <div>
                <small>Bruto</small>
                <strong>550 g</strong>
              </div>

              <div>
                <small>Tara</small>
                <strong>50 g</strong>
              </div>

              <div>
                <small>Netto</small>
                <strong>500 g</strong>
              </div>
            </div>
          </div>

          <div className="floating-note">
            <span>💡</span>

            <div>
              <strong>Belajar dari sekitar</strong>
              <small>
                Matematika ada di kehidupan kita.
              </small>
            </div>
          </div>
        </div>
      </section>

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