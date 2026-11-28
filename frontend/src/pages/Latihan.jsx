import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const daftarSoal = [
  {
    id: 1,
    kategori: 'Bruto',
    tingkat: 'Dasar',
    pertanyaan: 'Sebuah karung beras memiliki berat netto 10 kg dan tara 0,5 kg. Berapakah berat brutonya?',
    opsi: ['9,5 kg', '10 kg', '10,5 kg', '11 kg'],
    jawaban: 2,
    pembahasan: 'Bruto = Netto + Tara = 10 + 0,5 = 10,5 kg.',
  },
  {
    id: 2,
    kategori: 'Bruto',
    tingkat: 'Menengah',
    pertanyaan: 'Sebuah kotak berisi barang dengan netto 2.400 gram. Jika tara kemasannya 100 gram, berapa bruto kotak tersebut dalam kilogram?',
    opsi: ['2,3 kg', '2,4 kg', '2,5 kg', '2,6 kg'],
    jawaban: 2,
    pembahasan: 'Bruto = 2.400 + 100 = 2.500 gram = 2,5 kg.',
  },
  {
    id: 3,
    kategori: 'Bruto',
    tingkat: 'Tantangan',
    pertanyaan: 'Lima kemasan memiliki netto masing-masing 2 kg. Setiap kemasan memiliki tara 0,1 kg. Berapa total bruto kelima kemasan?',
    opsi: ['10 kg', '10,1 kg', '10,5 kg', '11 kg'],
    jawaban: 2,
    pembahasan: 'Bruto satu kemasan = 2 + 0,1 = 2,1 kg. Total bruto = 5 × 2,1 = 10,5 kg.',
  },
  {
    id: 4,
    kategori: 'Tara',
    tingkat: 'Dasar',
    pertanyaan: 'Sebuah kaleng memiliki bruto 1,5 kg dan netto 1,3 kg. Berapa berat taranya?',
    opsi: ['0,1 kg', '0,2 kg', '0,3 kg', '0,4 kg'],
    jawaban: 1,
    pembahasan: 'Tara = Bruto − Netto = 1,5 − 1,3 = 0,2 kg.',
  },
  {
    id: 5,
    kategori: 'Tara',
    tingkat: 'Menengah',
    pertanyaan: 'Sebuah kemasan memiliki bruto 4 kg. Jika persentase tara terhadap bruto adalah 5%, berapa berat tara?',
    opsi: ['0,1 kg', '0,2 kg', '0,3 kg', '0,4 kg'],
    jawaban: 1,
    pembahasan: 'Tara = 5% × 4 = 0,05 × 4 = 0,2 kg.',
  },
  {
    id: 6,
    kategori: 'Tara',
    tingkat: 'Tantangan',
    pertanyaan: 'Sebuah peti memiliki bruto 20 kg dan netto 18,5 kg. Berapa persentase tara terhadap bruto?',
    opsi: ['5%', '7,5%', '10%', '12,5%'],
    jawaban: 1,
    pembahasan: 'Tara = 20 − 18,5 = 1,5 kg. Persentase tara = (1,5 / 20) × 100% = 7,5%.',
  },
  {
    id: 7,
    kategori: 'Netto',
    tingkat: 'Dasar',
    pertanyaan: 'Sebuah bungkus tepung memiliki bruto 2 kg dan tara 0,15 kg. Berapa berat nettonya?',
    opsi: ['1,75 kg', '1,80 kg', '1,85 kg', '2,15 kg'],
    jawaban: 2,
    pembahasan: 'Netto = Bruto − Tara = 2 − 0,15 = 1,85 kg.',
  },
  {
    id: 8,
    kategori: 'Netto',
    tingkat: 'Menengah',
    pertanyaan: 'Sebuah kardus memiliki bruto 3.500 gram. Berat kardus kosong adalah 250 gram. Berapa netto barang di dalamnya?',
    opsi: ['3.000 gram', '3.150 gram', '3.250 gram', '3.750 gram'],
    jawaban: 2,
    pembahasan: 'Netto = 3.500 − 250 = 3.250 gram.',
  },
  {
    id: 9,
    kategori: 'Netto',
    tingkat: 'Tantangan',
    pertanyaan: 'Sebuah produk memiliki bruto 8 kg. Tara sebesar 12,5% dari bruto. Berapa berat netto produk tersebut?',
    opsi: ['6 kg', '7 kg', '7,5 kg', '8 kg'],
    jawaban: 1,
    pembahasan: 'Tara = 12,5% × 8 = 1 kg. Netto = 8 − 1 = 7 kg.',
  },
  {
    id: 10,
    kategori: 'Campuran',
    tingkat: 'Dasar',
    pertanyaan: 'Kemasan A memiliki bruto 5 kg dan tara 0,2 kg. Kemasan B memiliki bruto 5 kg dan tara 0,4 kg. Kemasan mana yang memiliki isi lebih banyak?',
    opsi: ['Kemasan A', 'Kemasan B', 'Keduanya sama', 'Tidak dapat ditentukan'],
    jawaban: 0,
    pembahasan: 'Netto A = 5 − 0,2 = 4,8 kg. Netto B = 5 − 0,4 = 4,6 kg. Jadi, kemasan A memiliki isi lebih banyak.',
  },
  {
    id: 11,
    kategori: 'Campuran',
    tingkat: 'Menengah',
    pertanyaan: 'Sebuah toko menerima 10 kotak dengan bruto masing-masing 2,5 kg. Jika setiap kotak memiliki tara 0,2 kg, berapa total netto seluruh barang?',
    opsi: ['20 kg', '21 kg', '23 kg', '25 kg'],
    jawaban: 2,
    pembahasan: 'Netto satu kotak = 2,5 − 0,2 = 2,3 kg. Total netto = 10 × 2,3 = 23 kg.',
  },
  {
    id: 12,
    kategori: 'Campuran',
    tingkat: 'Tantangan',
    pertanyaan: 'Sebuah produk memiliki bruto 12 kg. Tara sebesar 5% dari bruto. Jika produk tersebut dibagi sama rata ke dalam 3 bagian tanpa kemasan, berapa netto setiap bagian?',
    opsi: ['3,6 kg', '3,7 kg', '3,8 kg', '4 kg'],
    jawaban: 2,
    pembahasan: 'Tara = 5% × 12 = 0,6 kg. Netto = 12 − 0,6 = 11,4 kg. Setiap bagian = 11,4 ÷ 3 = 3,8 kg.',
  },
]

const kategori = ['Semua', 'Bruto', 'Tara', 'Netto', 'Campuran']
const tingkat = ['Semua', 'Dasar', 'Menengah', 'Tantangan']

function Latihan() {
  const [pilihan, setPilihan] = useState({})
  const [kategoriAktif, setKategoriAktif] = useState('Semua')
  const [tingkatAktif, setTingkatAktif] = useState('Semua')

  useEffect(() => {
    try {
      const tersimpan = localStorage.getItem('hasilLatihanMandiriNETRASA')

      if (tersimpan) {
        const data = JSON.parse(tersimpan)

        if (data && typeof data.pilihan === 'object' && !Array.isArray(data.pilihan)) {
          setPilihan(data.pilihan)
        }
      }
    } catch (error) {
      console.error('Gagal membaca progres latihan:', error)
    }
  }, [])

  const soalDitampilkan = useMemo(() => {
    return daftarSoal.filter((soal) => {
      const cocokKategori =
        kategoriAktif === 'Semua' || soal.kategori === kategoriAktif

      const cocokTingkat =
        tingkatAktif === 'Semua' || soal.tingkat === tingkatAktif

      return cocokKategori && cocokTingkat
    })
  }, [kategoriAktif, tingkatAktif])

  const jumlahTerjawab = Object.keys(pilihan).length

  const jumlahBenar = daftarSoal.filter(
    (soal) => pilihan[soal.id] === soal.jawaban
  ).length

  const skor = Math.round((jumlahBenar / daftarSoal.length) * 100)

  const simpanPilihan = (id, index) => {
  if (pilihan[id] !== undefined) return

  const pilihanBaru = {
    ...pilihan,
    [id]: index,
  }

  const jumlahTerjawabBaru = Object.keys(pilihanBaru).length

  const jumlahBenarBaru = daftarSoal.filter(
    (soal) => pilihanBaru[soal.id] === soal.jawaban
  ).length

  const skorBaru = Math.round(
    (jumlahBenarBaru / daftarSoal.length) * 100
  )

  setPilihan(pilihanBaru)

  localStorage.setItem(
    'hasilLatihanMandiriNETRASA',
    JSON.stringify({
      pilihan: pilihanBaru,
      jumlahTerjawab: jumlahTerjawabBaru,
      jumlahBenar: jumlahBenarBaru,
      skor: skorBaru,
      totalSoal: daftarSoal.length,
      tanggal: new Date().toLocaleString('id-ID'),
    })
  )
}

  const ulangiLatihan = () => {
    const konfirmasi = window.confirm(
      'Apakah kamu yakin ingin mengulang seluruh latihan? Progres sebelumnya akan dihapus.'
    )

    if (!konfirmasi) return

    setPilihan({})
    localStorage.removeItem('hasilLatihanMandiriNETRASA')
  }

  return (
    <main className="mandiri-page">
      <style>{`
        .mandiri-page {
          max-width: 1050px;
          margin: auto;
          padding: 45px 24px 75px;
          color: #493b47;
          font-family: 'DM Sans', sans-serif;
        }

        .mandiri-page * {
          box-sizing: border-box;
        }

        .mandiri-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .mandiri-label {
          display: inline-block;
          background: #fce8f1;
          color: #c45b88;
          padding: 8px 16px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.4px;
          margin-bottom: 15px;
        }

        .mandiri-header h1 {
          font-size: clamp(27px, 4vw, 38px);
          color: #633d55;
          margin: 0 0 12px;
          font-weight: 800;
        }

        .mandiri-header p {
          color: #897987;
          font-size: 14px;
          line-height: 1.8;
          max-width: 620px;
          margin: auto;
        }

        .mandiri-ringkasan {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-bottom: 28px;
        }

        .mandiri-stat {
          padding: 20px;
          border: 1px solid #f0dce7;
          background: white;
          border-radius: 16px;
          text-align: center;
        }

        .mandiri-stat span {
          display: block;
          color: #987b8d;
          font-size: 12px;
          margin-bottom: 8px;
        }

        .mandiri-stat strong {
          color: #ad5480;
          font-size: 25px;
          font-weight: 800;
        }

        .mandiri-filter {
          background: #fff4f8;
          border: 1px solid #f3dce7;
          padding: 22px;
          border-radius: 17px;
          margin-bottom: 25px;
        }

        .mandiri-filter h3 {
          color: #70445d;
          font-size: 14px;
          margin: 0 0 12px;
        }

        .mandiri-filter-group {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-bottom: 19px;
        }

        .mandiri-filter-group:last-child {
          margin-bottom: 0;
        }

        .mandiri-chip {
          border: 1px solid #ebd4e0;
          background: white;
          color: #946b82;
          padding: 9px 16px;
          border-radius: 25px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          transition: 0.2s;
        }

        .mandiri-chip.active {
          background: #bd648f;
          border-color: #bd648f;
          color: white;
        }

        .mandiri-progress {
          background: #fff;
          border: 1px solid #f0dce7;
          padding: 18px 20px;
          border-radius: 15px;
          margin-bottom: 25px;
        }

        .mandiri-progress-top {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          font-size: 12px;
          color: #886b7e;
          margin-bottom: 10px;
        }

        .mandiri-progress-track {
          height: 9px;
          background: #f4e3ec;
          border-radius: 20px;
          overflow: hidden;
        }

        .mandiri-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #dc91b2, #b85d8b);
          transition: width 0.3s;
        }

        .mandiri-soal {
          background: white;
          border: 1px solid #f0e4eb;
          border-radius: 18px;
          padding: 25px;
          margin-bottom: 20px;
          box-shadow: 0 5px 20px rgba(111, 66, 91, 0.04);
        }

        .mandiri-soal-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 17px;
        }

        .mandiri-nomor {
          color: #b45b85;
          font-size: 13px;
          font-weight: 800;
        }

        .mandiri-tags {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
        }

        .mandiri-tag {
          background: #faf0f5;
          color: #a36d87;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 10px;
          font-weight: 700;
        }

        .mandiri-soal h2 {
          font-size: 16px;
          line-height: 1.8;
          color: #5f4758;
          margin: 0 0 19px;
        }

        .mandiri-opsi {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 11px;
        }

        .mandiri-opsi button {
          text-align: left;
          padding: 14px;
          border: 1px solid #eadde5;
          border-radius: 12px;
          background: #fffafd;
          color: #695765;
          cursor: pointer;
          font-size: 13px;
          line-height: 1.6;
          transition: 0.2s;
        }

        .mandiri-opsi button:hover:not(:disabled) {
          border-color: #d98bad;
          background: #fff3f8;
        }

        .mandiri-opsi button:disabled {
          cursor: default;
          opacity: 1;
        }

        .mandiri-opsi button.benar {
          border-color: #72b99b;
          background: #edf9f2;
          color: #347b5a;
        }

        .mandiri-opsi button.salah {
          border-color: #e5a0a0;
          background: #fff0f0;
          color: #ae5555;
        }

        .mandiri-feedback {
          margin-top: 17px;
          padding: 15px;
          border-radius: 12px;
          font-size: 13px;
          line-height: 1.8;
        }

        .mandiri-feedback.benar {
          background: #edf9f2;
          color: #39795b;
        }

        .mandiri-feedback.salah {
          background: #fff3f1;
          color: #9d5c52;
        }

        .mandiri-feedback strong {
          display: block;
          margin-bottom: 5px;
        }

        .mandiri-kosong {
          padding: 35px 20px;
          background: white;
          border: 1px dashed #e5c8d7;
          border-radius: 16px;
          text-align: center;
          color: #96778a;
          font-size: 14px;
        }

        .mandiri-hasil {
          margin-top: 30px;
          padding: 27px;
          background: linear-gradient(135deg, #fff0f6, #fce5ef);
          border: 1px solid #f0d3e1;
          border-radius: 18px;
          text-align: center;
        }

        .mandiri-hasil span {
          font-size: 11px;
          color: #a45c7e;
          font-weight: 700;
          letter-spacing: 1.3px;
        }

        .mandiri-hasil h2 {
          color: #a94e7b;
          font-size: 42px;
          margin: 10px 0;
        }

        .mandiri-hasil p {
          color: #896a7c;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .mandiri-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 25px;
        }

        .mandiri-reset {
          border: none;
          background: #bd648f;
          color: white;
          padding: 13px 21px;
          border-radius: 11px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 700;
        }

        .mandiri-reset:hover {
          background: #a94e7b;
        }

        .mandiri-footer {
          text-align: center;
          margin-top: 35px;
        }

        .mandiri-footer a {
          color: #b15a83;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
        }

        @media (max-width: 600px) {
          .mandiri-page {
            padding: 30px 15px 50px;
          }

          .mandiri-ringkasan {
            gap: 8px;
          }

          .mandiri-stat {
            padding: 15px 8px;
          }

          .mandiri-stat strong {
            font-size: 21px;
          }

          .mandiri-soal {
            padding: 19px;
          }

          .mandiri-opsi {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <header className="mandiri-header">
        <span className="mandiri-label">
          NETRASA PRACTICE CENTER
        </span>

        <h1>Latihan Mandiri</h1>

        <p>
          Perkuat pemahamanmu tentang bruto, tara, dan netto
          melalui berbagai soal dengan tingkat kesulitan berbeda.
        </p>
      </header>

      <section className="mandiri-ringkasan">
        <div className="mandiri-stat">
          <span>Jumlah Soal</span>
          <strong>{daftarSoal.length}</strong>
        </div>

        <div className="mandiri-stat">
          <span>Sudah Dijawab</span>
          <strong>{jumlahTerjawab}</strong>
        </div>

        <div className="mandiri-stat">
          <span>Jawaban Benar</span>
          <strong>{jumlahBenar}</strong>
        </div>
      </section>

      <section className="mandiri-filter">
        <h3>Pilih Kategori Materi</h3>

        <div className="mandiri-filter-group">
          {kategori.map((item) => (
            <button
              key={item}
              className={`mandiri-chip ${kategoriAktif === item ? 'active' : ''}`}
              onClick={() => setKategoriAktif(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <h3>Pilih Tingkat Kesulitan</h3>

        <div className="mandiri-filter-group">
          {tingkat.map((item) => (
            <button
              key={item}
              className={`mandiri-chip ${tingkatAktif === item ? 'active' : ''}`}
              onClick={() => setTingkatAktif(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="mandiri-progress">
        <div className="mandiri-progress-top">
          <strong>Progres Pengerjaan</strong>
          <span>{jumlahTerjawab}/{daftarSoal.length} soal</span>
        </div>

        <div className="mandiri-progress-track">
          <div
            className="mandiri-progress-fill"
            style={{
              width: `${(jumlahTerjawab / daftarSoal.length) * 100}%`,
            }}
          />
        </div>
      </section>

      {soalDitampilkan.length > 0 ? (
        soalDitampilkan.map((soal) => {
          const sudahDijawab = pilihan[soal.id] !== undefined
          const benar = pilihan[soal.id] === soal.jawaban

          return (
            <article className="mandiri-soal" key={soal.id}>
              <div className="mandiri-soal-top">
                <span className="mandiri-nomor">
                  SOAL {soal.id}
                </span>

                <div className="mandiri-tags">
                  <span className="mandiri-tag">
                    {soal.kategori}
                  </span>

                  <span className="mandiri-tag">
                    {soal.tingkat}
                  </span>
                </div>
              </div>

              <h2>{soal.pertanyaan}</h2>

              <div className="mandiri-opsi">
                {soal.opsi.map((opsi, index) => {
                  let kelas = ''

                  if (sudahDijawab && index === soal.jawaban) {
                    kelas = 'benar'
                  } else if (
                    sudahDijawab &&
                    index === pilihan[soal.id]
                  ) {
                    kelas = 'salah'
                  }

                  return (
                    <button
                      key={index}
                      className={kelas}
                      disabled={sudahDijawab}
                      onClick={() => simpanPilihan(soal.id, index)}
                    >
                      {String.fromCharCode(65 + index)}. {opsi}
                    </button>
                  )
                })}
              </div>

              {sudahDijawab && (
                <div className={`mandiri-feedback ${benar ? 'benar' : 'salah'}`}>
                  <strong>
                    {benar ? '✓ Jawaban benar!' : '✕ Jawaban belum tepat.'}
                  </strong>

                  <div>
                    <b>Pembahasan:</b> {soal.pembahasan}
                  </div>
                </div>
              )}
            </article>
          )
        })
      ) : (
        <div className="mandiri-kosong">
          Tidak ada soal untuk kombinasi kategori dan tingkat kesulitan ini.
        </div>
      )}

      {jumlahTerjawab === daftarSoal.length && (
        <section className="mandiri-hasil">
          <span>YOUR PRACTICE RESULT</span>

          <h2>{skor}/100</h2>

          <p>
            Kamu telah menyelesaikan seluruh soal latihan mandiri.
            <br />
            Jawaban benar: {jumlahBenar} dari {daftarSoal.length} soal.
          </p>
        </section>
      )}

      <div className="mandiri-actions">
        <button
          className="mandiri-reset"
          onClick={ulangiLatihan}
        >
          ↻ Ulangi Seluruh Latihan
        </button>
      </div>

      <div className="mandiri-footer">
        <Link to="/materi">
          ← Kembali ke Materi Pembelajaran
        </Link>
      </div>
    </main>
  )
}

export default Latihan