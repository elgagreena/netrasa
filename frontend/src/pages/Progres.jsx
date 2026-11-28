import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Progres() {
  const [dataLatihan, setDataLatihan] = useState(null)
  const [dataLatihanMandiri, setDataLatihanMandiri] = useState(null)

  useEffect(() => {
    try {
      const data = localStorage.getItem('hasilLatihanNETRASA')

      if (data) {
        const hasil = JSON.parse(data)

        if (hasil && typeof hasil === 'object') {
          setDataLatihan(hasil)
        }
      }
    } catch (error) {
      console.error('Gagal membaca progres literasi:', error)
      setDataLatihan(null)
    }

    try {
      const dataMandiri = localStorage.getItem(
        'hasilLatihanMandiriNETRASA'
      )

      if (dataMandiri) {
        const hasilMandiri = JSON.parse(dataMandiri)

        if (hasilMandiri && typeof hasilMandiri === 'object') {
          setDataLatihanMandiri(hasilMandiri)
        }
      }
    } catch (error) {
      console.error('Gagal membaca progres latihan mandiri:', error)
      setDataLatihanMandiri(null)
    }
  }, [])

  // DATA LITERASI MATEMATIS

  const jawaban = Array.isArray(dataLatihan?.jawaban)
    ? dataLatihan.jawaban
    : []

  const jumlahSoal = jawaban.filter(
    (item) => typeof item === 'string' && item.trim() !== ''
  ).length

  const totalSkor = Number(dataLatihan?.totalSkor) || 0

  const persentase = Math.min(
    100,
    Math.max(0, Math.round((totalSkor / 24) * 100))
  )

  // DATA LATIHAN MANDIRI

  const jumlahSoalMandiri =
    Number(dataLatihanMandiri?.jumlahTerjawab) || 0

  const jumlahBenarMandiri =
    Number(dataLatihanMandiri?.jumlahBenar) || 0

  const skorMandiri =
    Number(dataLatihanMandiri?.skor) || 0

  const totalSoalMandiri =
    Number(dataLatihanMandiri?.totalSoal) || 12

  const persentaseMandiri = Math.min(
    100,
    Math.max(0, skorMandiri)
  )

  // DATA MATERI

  const dataMateri = [
    {
      nama: 'Bruto',
      nomor: '01',
      simbol: '📦',
      deskripsi: 'Memahami berat keseluruhan suatu produk.',
    },
    {
      nama: 'Tara',
      nomor: '02',
      simbol: '⚖️',
      deskripsi: 'Memahami berat kemasan atau wadah.',
    },
    {
      nama: 'Netto',
      nomor: '03',
      simbol: '🌾',
      deskripsi: 'Memahami berat bersih isi produk.',
    },
  ]

  const warnaKartu = {
    background: '#ffffff',
    border: '1px solid #f1dce6',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 5px 20px rgba(199,109,145,0.07)',
  }

  const tombolStyle = {
    display: 'inline-block',
    padding: '13px 22px',
    borderRadius: '10px',
    background: '#c76d91',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '13px',
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: '55px 8%',
        background: '#fffafd',
        color: '#493640',
      }}
    >
      {/* HEADER */}

      <div style={{ marginBottom: '35px' }}>
        <span
          style={{
            color: '#bd6688',
            fontSize: '11px',
            fontWeight: '800',
            letterSpacing: '2px',
          }}
        >
          PERKEMBANGAN BELAJAR
        </span>

        <h1 style={{ fontSize: '32px', marginTop: '12px' }}>
          Progres Belajarku
        </h1>

        <p style={{ color: '#806d77', maxWidth: '550px' }}>
          Pantau perjalananmu dalam memahami konsep
          Bruto, Tara, dan Netto melalui NETRASA.
        </p>
      </div>

      {/* STATISTIK */}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '18px',
          marginBottom: '40px',
        }}
      >
        {[
          {
            judul: 'Materi Pembelajaran',
            angka: '3',
            satuan: 'Materi tersedia',
            ikon: '📚',
          },
          {
            judul: 'Soal Literasi',
            angka: `${jumlahSoal}/4`,
            satuan: 'Soal dikerjakan',
            ikon: '✏️',
          },
          {
            judul: 'Skor Literasi',
            angka: `${totalSkor}/24`,
            satuan: 'Total skor literasi',
            ikon: '🏆',
          },
          {
            judul: 'Persentase Literasi',
            angka: `${persentase}%`,
            satuan: 'Pencapaian literasi',
            ikon: '📈',
          },
        ].map((item) => (
          <div key={item.judul} style={warnaKartu}>
            <span style={{ fontSize: '25px' }}>{item.ikon}</span>

            <p
              style={{
                color: '#806d77',
                fontSize: '13px',
                marginTop: '15px',
              }}
            >
              {item.judul}
            </p>

            <h2
              style={{
                color: '#bd6688',
                fontSize: '28px',
                margin: '5px 0',
              }}
            >
              {item.angka}
            </h2>

            <small style={{ color: '#a68e9a' }}>
              {item.satuan}
            </small>
          </div>
        ))}
      </div>

      {/* PROGRES LITERASI */}

      <section style={{ ...warnaKartu, marginBottom: '35px' }}>
        <h2 style={{ fontSize: '20px' }}>
          Ringkasan Literasi Matematis
        </h2>

        <p style={{ color: '#806d77', fontSize: '13px' }}>
          Persentase pencapaian hasil Literasi Matematis.
        </p>

        <div
          style={{
            width: '100%',
            height: '13px',
            background: '#f8e6ee',
            borderRadius: '20px',
            overflow: 'hidden',
            marginTop: '20px',
          }}
        >
          <div
            style={{
              width: `${persentase}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #c76d91, #e5a1bb)',
              borderRadius: '20px',
              transition: 'width 0.5s ease',
            }}
          />
        </div>

        <p
          style={{
            color: '#bd6688',
            fontWeight: '800',
            textAlign: 'right',
            fontSize: '13px',
          }}
        >
          {persentase}% tercapai
        </p>
      </section>

      {/* MATERI */}

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '22px' }}>
          Perkembangan Materi
        </h2>

        <p style={{ color: '#806d77', fontSize: '13px' }}>
          Tiga konsep utama dalam pembelajaran NETRASA.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '18px',
            marginTop: '20px',
          }}
        >
          {dataMateri.map((item) => (
            <div key={item.nomor} style={warnaKartu}>
              <span style={{ fontSize: '30px' }}>
                {item.simbol}
              </span>

              <p
                style={{
                  color: '#bd6688',
                  fontSize: '11px',
                  fontWeight: '800',
                  marginTop: '15px',
                }}
              >
                MATERI {item.nomor}
              </p>

              <h3 style={{ fontSize: '20px' }}>
                {item.nama}
              </h3>

              <p
                style={{
                  color: '#806d77',
                  fontSize: '13px',
                }}
              >
                {item.deskripsi}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HASIL LITERASI MATEMATIS */}

      <section style={{ ...warnaKartu, marginBottom: '25px' }}>
        <h2 style={{ fontSize: '22px' }}>
          Hasil Literasi Matematis
        </h2>

        {dataLatihan ? (
          <div style={{ marginTop: '20px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '15px',
              }}
            >
              <div>
                <small style={{ color: '#a68e9a' }}>
                  Skor akhir
                </small>

                <h1
                  style={{
                    fontSize: '38px',
                    color: '#bd6688',
                    margin: '5px 0',
                  }}
                >
                  {totalSkor}/24
                </h1>
              </div>

              <div>
                <small style={{ color: '#a68e9a' }}>
                  Soal dikerjakan
                </small>

                <h2 style={{ marginTop: '8px' }}>
                  {jumlahSoal}/4
                </h2>
              </div>
            </div>

            <p style={{ color: '#806d77', fontSize: '13px' }}>
              Tanggal pengerjaan: {dataLatihan.tanggal || '-'}
            </p>
          </div>
        ) : (
          <p style={{ color: '#806d77' }}>
            Belum ada hasil Literasi Matematis. Yuk, mulai kerjakan soal!
          </p>
        )}
      </section>

      {/* HASIL LATIHAN MANDIRI */}

      <section style={{ ...warnaKartu, marginBottom: '35px' }}>
        <h2 style={{ fontSize: '22px' }}>
          Hasil Latihan Mandiri
        </h2>

        {dataLatihanMandiri ? (
          <div style={{ marginTop: '20px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '18px',
              }}
            >
              <div>
                <small style={{ color: '#a68e9a' }}>
                  Soal dikerjakan
                </small>

                <h2 style={{ color: '#bd6688', marginTop: '8px' }}>
                  {jumlahSoalMandiri}/{totalSoalMandiri}
                </h2>
              </div>

              <div>
                <small style={{ color: '#a68e9a' }}>
                  Jawaban benar
                </small>

                <h2 style={{ color: '#bd6688', marginTop: '8px' }}>
                  {jumlahBenarMandiri}
                </h2>
              </div>

              <div>
                <small style={{ color: '#a68e9a' }}>
                  Skor latihan
                </small>

                <h2 style={{ color: '#bd6688', marginTop: '8px' }}>
                  {skorMandiri}/100
                </h2>
              </div>
            </div>

            <div
              style={{
                width: '100%',
                height: '13px',
                background: '#f8e6ee',
                borderRadius: '20px',
                overflow: 'hidden',
                marginTop: '22px',
              }}
            >
              <div
                style={{
                  width: `${persentaseMandiri}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #c76d91, #e5a1bb)',
                  borderRadius: '20px',
                  transition: 'width 0.5s ease',
                }}
              />
            </div>

            <p
              style={{
                color: '#bd6688',
                fontWeight: '800',
                textAlign: 'right',
                fontSize: '13px',
              }}
            >
              {persentaseMandiri}% tercapai
            </p>

            <p style={{ color: '#806d77', fontSize: '13px' }}>
              Tanggal pengerjaan: {dataLatihanMandiri.tanggal || '-'}
            </p>
          </div>
        ) : (
          <p style={{ color: '#806d77' }}>
            Belum ada progres latihan mandiri. Yuk, mulai kerjakan soal!
          </p>
        )}
      </section>

      {/* NAVIGASI */}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '15px',
        }}
      >
        <Link to="/materi" style={tombolStyle}>
          Pelajari Materi →
        </Link>

        <Link to="/literasi" style={tombolStyle}>
          Kerjakan Literasi →
        </Link>

        <Link to="/latihan" style={tombolStyle}>
          Latihan Mandiri →
        </Link>
      </div>
    </main>
  )
}

export default Progres