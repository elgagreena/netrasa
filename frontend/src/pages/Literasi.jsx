import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const daftarSoal = [
  {
    indikator: 'Mathematical Reasoning',
    soal: 'Toko A menjual beras dengan berat bruto 5 kg dan tara 0,2 kg. Toko B menjual beras dengan berat bruto 5,2 kg dan tara 0,5 kg. Jika harga kedua kemasan sama, kemasan dari toko mana yang sebaiknya dipilih agar memperoleh beras lebih banyak? Jelaskan alasan matematisnya.',
    petunjuk: 'Bandingkan berat netto kedua kemasan.',
  },
  {
    indikator: 'Formulating Situations Mathematically',
    soal: 'Ibu membeli gula dengan berat bersih (netto) 8 kg. Kemasan karung yang digunakan memiliki berat (tara) 0,25 kg. Buatlah model matematika untuk menentukan berat seluruh gula beserta karung (bruto), kemudian hitung hasilnya.',
    petunjuk: 'Identifikasi informasi yang diketahui dan gunakan hubungan bruto, netto, dan tara.',
  },
  {
    indikator: 'Employing Mathematical Concepts, Facts, and Procedures',
    soal: 'Sebuah peti berisi buah memiliki berat bruto 25 kg. Setelah buah dikeluarkan, berat peti kosong adalah 1,5 kg. Tentukan berat tara dan persentase tara terhadap bruto. Tunjukkan langkah perhitunganmu.',
    petunjuk: 'Hitung netto terlebih dahulu, kemudian gunakan rumus persentase tara.',
  },
  {
    indikator: 'Interpreting, Applying, and Evaluating Mathematical Outcomes',
    soal: 'Raka membeli satu kaleng biskuit dengan berat bruto 1,2 kg. Berat kaleng kosong adalah 0,2 kg. Raka menghitung berat netto dengan menjumlahkan bruto dan tara sehingga memperoleh 1,4 kg. Apakah perhitungan Raka benar? Periksa kembali hasilnya, tentukan berat netto yang tepat, dan jelaskan alasanmu.',
    petunjuk: 'Ingat bahwa netto adalah berat isi tanpa kemasan.',
  },
]

function Literasi() {
  const [jawaban, setJawaban] = useState(['', '', '', ''])
  const [hasil, setHasil] = useState(null)
  const [sedangMenilai, setSedangMenilai] = useState(false)

  useEffect(() => {
    try {
      const tersimpan = localStorage.getItem('hasilLatihanNETRASA')

      if (!tersimpan) return

      const data = JSON.parse(tersimpan)

      if (
        Array.isArray(data.jawaban) &&
        data.jawaban.length === 4
      ) {
        setJawaban(data.jawaban)
      }

      const hasilValid =
        Array.isArray(data.hasil) &&
        data.hasil.length === 4 &&
        data.hasil.every(
          (item) =>
            Array.isArray(item.nilaiTahap) &&
            Array.isArray(item.bobot) &&
            Array.isArray(item.alasanTahap)
        )

      if (hasilValid) {
        setHasil(data.hasil)
      } else {
        localStorage.removeItem('hasilLatihanNETRASA')
      }
    } catch (error) {
      console.error('Gagal membaca data latihan:', error)
      localStorage.removeItem('hasilLatihanNETRASA')
    }
  }, [])

  const ubahJawaban = (index, nilai) => {
    const jawabanBaru = [...jawaban]
    jawabanBaru[index] = nilai

    setJawaban(jawabanBaru)
    setHasil(null)

    localStorage.removeItem('hasilLatihanNETRASA')
  }

  const periksaJawaban = async () => {
    if (jawaban.some((item) => !item.trim())) {
      alert('Lengkapi semua jawaban terlebih dahulu.')
      return
    }

    setSedangMenilai(true)

    try {
      const pemeriksaan = []

      for (let index = 0; index < daftarSoal.length; index++) {
        const soal = daftarSoal[index]

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/nilai`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              indikator: soal.indikator,
              jawaban: jawaban[index],
            }),
          }
        )

        if (!response.ok) {
          throw new Error('Penilaian gagal dilakukan.')
        }

        const data = await response.json()

        pemeriksaan.push({
          skor: data.total_skor,
          skorMaksimal: data.skor_maksimal,
          nilaiTahap: data.nilai_tahap,
          bobot: data.bobot,
          alasanTahap: data.alasan_tahap,
          umpanBalik: data.umpan_balik,
        })
      }

      const dataHasil = {
        jawaban,
        hasil: pemeriksaan,
        totalSkor: pemeriksaan.reduce(
          (total, item) => total + item.skor,
          0
        ),
        tanggal: new Date().toLocaleString('id-ID'),
      }

      setHasil(pemeriksaan)

      localStorage.setItem(
        'hasilLatihanNETRASA',
        JSON.stringify(dataHasil)
      )
    } catch (error) {
      console.error('Kesalahan penilaian:', error)

      alert(
        'Penilaian gagal. Pastikan backend NETRASA sedang berjalan.'
      )
    } finally {
      setSedangMenilai(false)
    }
  }

  const totalSkor = hasil
    ? hasil.reduce((total, item) => total + item.skor, 0)
    : 0

  const totalMaksimal = hasil
    ? hasil.reduce((total, item) => total + item.skorMaksimal, 0)
    : 24

  const persentase = totalMaksimal > 0
    ? Math.round((totalSkor / totalMaksimal) * 100)
    : 0

  return (
    <main className="latihan-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .latihan-page {
          max-width: 1000px;
          margin: 0 auto;
          padding: 48px 24px 70px;
          font-family: 'DM Sans', sans-serif;
          color: #493b47;
        }

        .latihan-page * {
          box-sizing: border-box;
        }

        .latihan-header {
          text-align: center;
          margin-bottom: 38px;
        }

        .latihan-label {
          display: inline-block;
          padding: 8px 16px;
          border-radius: 30px;
          background: #fce8f1;
          color: #c45b88;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          margin-bottom: 16px;
        }

        .latihan-header h1 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(27px, 4vw, 38px);
          font-weight: 800;
          color: #633d55;
          margin: 0 0 12px;
          line-height: 1.3;
        }

        .latihan-header p {
          max-width: 600px;
          margin: auto;
          color: #897987;
          font-size: 15px;
          line-height: 1.8;
        }

        .latihan-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          padding: 17px 20px;
          background: #fff3f8;
          border: 1px solid #f5dce8;
          border-radius: 15px;
          margin-bottom: 25px;
          font-size: 13px;
          color: #96627c;
        }

        .latihan-info strong {
          color: #b34f7d;
        }

        .soal-card {
          background: #ffffff;
          border: 1px solid #f0e4eb;
          border-radius: 20px;
          padding: 26px;
          margin-bottom: 22px;
          box-shadow: 0 5px 20px rgba(111, 66, 91, 0.045);
          transition: 0.2s ease;
        }

        .soal-card:focus-within {
          border-color: #e8a8c4;
          box-shadow: 0 7px 24px rgba(196, 91, 136, 0.09);
        }

        .soal-top {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 20px;
        }

        .soal-number {
          min-width: 43px;
          height: 43px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 13px;
          background: #f9e4ee;
          color: #b94f7d;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 18px;
          font-weight: 800;
        }

        .soal-heading {
          flex: 1;
        }

        .soal-heading h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 19px;
          color: #634458;
          margin: 0 0 7px;
          font-weight: 800;
        }

        .soal-indikator {
          display: inline-block;
          padding: 5px 10px;
          background: #faf1f6;
          color: #a36d87;
          border-radius: 7px;
          font-size: 11px;
          font-weight: 600;
          line-height: 1.5;
        }

        .soal-text {
          font-size: 15px;
          line-height: 1.85;
          color: #5f5360;
          margin: 0 0 19px;
        }

        .jawaban-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #704c63;
          margin-bottom: 9px;
        }

        .jawaban-input {
          width: 100%;
          min-height: 145px;
          padding: 16px;
          border: 1px solid #eadde5;
          border-radius: 13px;
          background: #fffafd;
          color: #51434e;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          line-height: 1.8;
          resize: vertical;
          outline: none;
          transition: 0.2s;
        }

        .jawaban-input:focus {
          border-color: #d98bad;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(217, 139, 173, 0.13);
        }

        .jawaban-input::placeholder {
          color: #b7a8b2;
        }

        .petunjuk-box {
          margin-top: 13px;
          padding: 12px 15px;
          background: #fff8eb;
          border-radius: 10px;
          color: #9a7b48;
          font-size: 12px;
          line-height: 1.7;
        }

        .petunjuk-box strong {
          color: #98713b;
        }

        .hasil-card {
          margin-top: 23px;
          padding: 21px;
          border-radius: 15px;
          background: #fff5f9;
          border: 1px solid #f3dce7;
        }

        .hasil-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 14px;
        }

        .hasil-card-top h3 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #70445d;
          font-size: 16px;
          margin: 0;
          font-weight: 800;
        }

        .skor-badge {
          padding: 8px 13px;
          border-radius: 9px;
          background: #f3d8e6;
          color: #a74875;
          font-size: 14px;
          font-weight: 800;
        }

        .skor-progress {
          width: 100%;
          height: 8px;
          background: #f0dce6;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 17px;
        }

        .skor-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #d77da4, #b85d8b);
          border-radius: 20px;
          transition: width 0.4s ease;
        }

        .detail-tahap {
          border-top: 1px solid #efd9e4;
          padding-top: 13px;
        }

        .detail-tahap summary {
          cursor: pointer;
          color: #a14e77;
          font-size: 13px;
          font-weight: 700;
          list-style: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .detail-tahap summary::-webkit-details-marker {
          display: none;
        }

        .detail-tahap summary::after {
          content: '+';
          font-size: 20px;
          font-weight: 500;
        }

        .detail-tahap[open] summary::after {
          content: '−';
        }

        .tahap-list {
          display: grid;
          gap: 9px;
          margin-top: 15px;
        }

        .tahap-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          padding: 13px;
          background: #ffffff;
          border: 1px solid #f0e4eb;
          border-radius: 10px;
        }

        .tahap-content {
          flex: 1;
        }

        .tahap-content strong {
          display: block;
          color: #765269;
          font-size: 12px;
          margin-bottom: 5px;
        }

        .tahap-content p {
          color: #887987;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        .tahap-nilai {
          white-space: nowrap;
          color: #b34f7d;
          font-size: 12px;
          font-weight: 800;
        }

        .umpan-balik {
          margin-top: 14px;
          padding: 14px;
          background: #ffffff;
          border-radius: 10px;
          color: #796373;
          font-size: 13px;
          line-height: 1.8;
        }

        .umpan-balik strong {
          display: block;
          color: #a14e77;
          margin-bottom: 4px;
        }

        .latihan-submit {
          display: flex;
          justify-content: center;
          margin: 35px 0;
        }

        .periksa-button {
          border: none;
          border-radius: 13px;
          padding: 16px 32px;
          background: linear-gradient(135deg, #cf78a0, #ae5785);
          color: #ffffff;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(174, 87, 133, 0.2);
          transition: 0.2s;
        }

        .periksa-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 9px 20px rgba(174, 87, 133, 0.27);
        }

        .periksa-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .rekap-card {
          padding: 30px;
          border-radius: 20px;
          background: linear-gradient(135deg, #fff0f6, #fce5ef);
          border: 1px solid #f0d3e1;
          text-align: center;
          margin: 30px 0;
        }

        .rekap-card span {
          color: #a45c7e;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .rekap-card h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 45px;
          font-weight: 800;
          color: #a94e7b;
          margin: 12px 0 5px;
        }

        .rekap-card p {
          color: #896a7c;
          font-size: 13px;
          margin: 0;
          line-height: 1.7;
        }

        .rekap-progress {
          max-width: 350px;
          height: 9px;
          background: #efd4e1;
          border-radius: 20px;
          overflow: hidden;
          margin: 20px auto 0;
        }

        .rekap-progress div {
          height: 100%;
          background: #bd648f;
          border-radius: 20px;
        }

        .latihan-footer {
          text-align: center;
          margin-top: 35px;
        }

        .latihan-footer a {
          color: #b15a83;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
        }

        .latihan-footer a:hover {
          color: #813c61;
        }

        @media (max-width: 600px) {
          .latihan-page {
            padding: 30px 15px 50px;
          }

          .soal-card {
            padding: 19px;
          }

          .soal-heading h2 {
            font-size: 17px;
          }

          .latihan-info {
            align-items: flex-start;
            flex-direction: column;
          }

          .rekap-card {
            padding: 24px 15px;
          }

          .tahap-item {
            flex-direction: column;
          }
        }
      `}</style>

      <header className="latihan-header">
        <span className="latihan-label">
          NETRASA LEARNING EXPERIENCE
        </span>

        <h1>Latihan Literasi Matematis</h1>

        <p>
          Saatnya menguji pemahamanmu! Kerjakan setiap soal
          dengan teliti dan tunjukkan proses berpikirmu.
        </p>
      </header>

      <div className="latihan-info">
        <span>📝 <strong>4 Soal</strong> Literasi Matematis</span>
        <span>⭐ Skor Maksimal: <strong>24 Poin</strong></span>
        <span>💡 Tuliskan langkah penyelesaianmu</span>
      </div>

      {daftarSoal.map((soal, index) => {
        const dataHasil = hasil?.[index]

        const persentaseSoal = dataHasil?.skorMaksimal
          ? (dataHasil.skor / dataHasil.skorMaksimal) * 100
          : 0

        return (
          <article className="soal-card" key={index}>
            <div className="soal-top">
              <div className="soal-number">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="soal-heading">
                <h2>Soal {index + 1}</h2>

                <span className="soal-indikator">
                  {soal.indikator}
                </span>
              </div>
            </div>

            <p className="soal-text">
              {soal.soal}
            </p>

            <label className="jawaban-label">
              Jawaban dan langkah penyelesaian
            </label>

            <textarea
              className="jawaban-input"
              value={jawaban[index]}
              onChange={(event) =>
                ubahJawaban(index, event.target.value)
              }
              placeholder="Tuliskan informasi yang diketahui, rumus, proses perhitungan, dan kesimpulan..."
            />

            <div className="petunjuk-box">
              <strong>💡 Petunjuk:</strong> {soal.petunjuk}
            </div>

            {dataHasil && (
              <div className="hasil-card">
                <div className="hasil-card-top">
                  <h3>Hasil Penilaian</h3>

                  <span className="skor-badge">
                    {dataHasil.skor}/{dataHasil.skorMaksimal} Poin
                  </span>
                </div>

                <div className="skor-progress">
                  <div
                    className="skor-progress-fill"
                    style={{ width: `${persentaseSoal}%` }}
                  />
                </div>

                <details className="detail-tahap">
                  <summary>
                    Lihat rincian penilaian setiap tahap
                  </summary>

                  <div className="tahap-list">
                    {dataHasil.nilaiTahap.map((nilai, tahap) => (
                      <div className="tahap-item" key={tahap}>
                        <div className="tahap-content">
                          <strong>Tahap {tahap + 1}</strong>

                          <p>
                            {dataHasil.alasanTahap[tahap]}
                          </p>
                        </div>

                        <span className="tahap-nilai">
                          {nilai}/{dataHasil.bobot[tahap]}
                        </span>
                      </div>
                    ))}
                  </div>
                </details>

                <div className="umpan-balik">
                  <strong>💬 Umpan Balik</strong>
                  {dataHasil.umpanBalik}
                </div>
              </div>
            )}
          </article>
        )
      })}

      <div className="latihan-submit">
        <button
          className="periksa-button"
          onClick={periksaJawaban}
          disabled={sedangMenilai}
        >
          {sedangMenilai
            ? '⏳ Sedang Memeriksa Jawaban...'
            : '✦ Periksa Jawaban'}
        </button>
      </div>

      {hasil && (
        <section className="rekap-card">
          <span>YOUR LEARNING PROGRESS</span>

          <h2>
            {totalSkor}<small style={{ fontSize: '21px' }}>
              /{totalMaksimal}
            </small>
          </h2>

          <p>
            Kamu telah menyelesaikan seluruh latihan literasi matematis.
          </p>

          <div className="rekap-progress">
            <div style={{ width: `${persentase}%` }} />
          </div>

          <p style={{ marginTop: '12px', fontWeight: 700 }}>
            {persentase}% dari total skor maksimal
          </p>
        </section>
      )}

      <div className="latihan-footer">
        <Link to="/materi">
          ← Kembali ke Materi Pembelajaran
        </Link>
      </div>
    </main>
  )
}

export default Literasi 