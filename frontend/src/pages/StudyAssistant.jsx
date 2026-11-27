import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'

const pesanAwal = {
  tipe: 'assistant',
  isi: 'Halo! Aku Study Assistant NETRASA. Aku siap menemanimu memahami konsep Bruto, Tara, dan Netto. Ada materi atau soal yang ingin kamu diskusikan?',
}

function StudyAssistant() {
  const [pesan, setPesan] = useState('')
  const [sedangMemproses, setSedangMemproses] = useState(false)

  const [riwayat, setRiwayat] = useState(() => {
    try {
      const tersimpan = localStorage.getItem('riwayatNETRASA')
      return tersimpan ? JSON.parse(tersimpan) : [pesanAwal]
    } catch {
      return [pesanAwal]
    }
  })

  const chatEndRef = useRef(null)

  useEffect(() => {
    localStorage.setItem(
      'riwayatNETRASA',
      JSON.stringify(riwayat)
    )
  }, [riwayat])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [riwayat, sedangMemproses])

  const hapusPercakapan = () => {
    setRiwayat([pesanAwal])
    localStorage.setItem(
      'riwayatNETRASA',
      JSON.stringify([pesanAwal])
    )
  }

  const kirimPesan = async (event) => {
    event.preventDefault()

    if (!pesan.trim() || sedangMemproses) return

    const pertanyaan = pesan.trim()
    const riwayatSebelumnya = riwayat

    setRiwayat((sebelumnya) => [
      ...sebelumnya,
      { tipe: 'user', isi: pertanyaan },
    ])

    setPesan('')
    setSedangMemproses(true)

    try {
      const response = await fetch(
        '${import.meta.env.VITE_API_URL}/chat',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            pesan: pertanyaan,
            riwayat: riwayatSebelumnya.map((item) => ({
              tipe: item.tipe,
              isi: item.isi,
            })),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Terjadi kesalahan.')
      }

      setRiwayat((sebelumnya) => [
        ...sebelumnya,
        {
          tipe: 'assistant',
          isi: data.jawaban,
        },
      ])
    } catch (error) {
      console.error('Kesalahan:', error)

      setRiwayat((sebelumnya) => [
        ...sebelumnya,
        {
          tipe: 'assistant',
          isi: 'Maaf, Study Assistant belum dapat merespons. Pastikan backend NETRASA sedang berjalan, lalu coba lagi.',
        },
      ])
    } finally {
      setSedangMemproses(false)
    }
  }

  return (
    <section className="assistant-section">
      <div className="assistant-heading">
        <span className="eyebrow">
          PENDAMPING BELAJAR
        </span>

        <h1>
          Belajar Lebih Mudah dengan{' '}
          <span>Study Assistant.</span>
        </h1>

        <p>
          Diskusikan pertanyaanmu dan pahami konsep
          Bruto, Tara, dan Netto melalui bimbingan
          interaktif secara bertahap.
        </p>
      </div>

      <div className="assistant-container">
        <div className="assistant-topbar">
          <div className="assistant-profile">
            <div className="assistant-avatar">N</div>

            <div className="assistant-profile-info">
              <h3>NETRASA Study Assistant</h3>
              <span>
                <i className="assistant-status"></i>
                Pendamping belajar matematika
              </span>
            </div>
          </div>

          <button
            type="button"
            className="clear-chat-button"
            onClick={hapusPercakapan}
            disabled={sedangMemproses}
          >
            ↻ <span>Hapus Percakapan</span>
          </button>
        </div>

        <div className="chat-area">
          <div className="chat-date">
            RUANG DISKUSI NETRASA
          </div>

          {riwayat.map((item, index) => (
            <div
              key={index}
              className={`chat-message ${item.tipe}`}
            >
              {item.tipe === 'assistant' && (
                <div className="message-avatar">
                  N
                </div>
              )}

              <div className="chat-content">
                <span className="message-sender">
                  {item.tipe === 'assistant'
                    ? 'NETRASA Assistant'
                    : 'Kamu'}
                </span>

                <div className="chat-bubble">
                  {item.tipe === 'assistant' ? (
                    <ReactMarkdown>
                      {item.isi}
                    </ReactMarkdown>
                  ) : (
                    item.isi
                  )}
                </div>
              </div>
            </div>
          ))}

          {sedangMemproses && (
            <div className="chat-message assistant">
              <div className="message-avatar">N</div>

              <div className="chat-content">
                <span className="message-sender">
                  NETRASA Assistant
                </span>

                <div className="chat-bubble typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                  <small>Sedang menyusun jawaban...</small>
                </div>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        <div className="chat-input-area">
          <form
            className="chat-form"
            onSubmit={kirimPesan}
          >
            <input
              type="text"
              placeholder="Tulis pertanyaanmu di sini..."
              value={pesan}
              onChange={(event) =>
                setPesan(event.target.value)
              }
              disabled={sedangMemproses}
            />

            <button
              type="submit"
              disabled={
                sedangMemproses || !pesan.trim()
              }
            >
              {sedangMemproses
                ? 'Memproses...'
                : 'Kirim →'}
            </button>
          </form>

          <div className="assistant-note">
            ✦ NETRASA membantumu memahami proses
            berpikir, bukan sekadar memberikan jawaban.
          </div>
        </div>
      </div>

      <div className="assistant-navigation">
        <Link to="/latihan">
          ← Kembali ke Latihan
        </Link>

        <Link to="/progres">
          Lihat Progres Belajar →
        </Link>
      </div>
    </section>
  )
}

export default StudyAssistant