import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'

import Beranda from './pages/Beranda'
import Materi from './pages/Materi'
import DetailMateri from './pages/DetailMateri'
import Latihan from './pages/Latihan'
import Literasi from './pages/Literasi'
import StudyAssistant from './pages/StudyAssistant'
import Progres from './pages/Progres'

import './App.css'

function Navbar() {
  const location = useLocation()

  const menu = [
  { nama: 'Beranda', tujuan: '/' },
  { nama: 'Materi', tujuan: '/materi' },
  { nama: 'Literasi', tujuan: '/literasi' },
  { nama: 'Latihan', tujuan: '/latihan' },
  { nama: 'Study Assistant', tujuan: '/study-assistant' },
  { nama: 'Progres', tujuan: '/progres' },
]

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-icon">N</span>
        <span>
          NETRASA
          <small>Belajar Matematika</small>
        </span>
      </Link>

      <div className="navbar-menu">
        {menu.map((item) => (
          <Link
            key={item.tujuan}
            to={item.tujuan}
            className={
              location.pathname === item.tujuan ||
              (item.tujuan === '/materi' &&
                location.pathname.startsWith('/materi/'))
                ? 'navbar-link active'
                : 'navbar-link'
            }
          >
            {item.nama}
          </Link>
        ))}
      </div>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/materi" element={<Materi />} />
        <Route path="/materi/:id" element={<DetailMateri />} />
        <Route path="/latihan" element={<Latihan />} />
        <Route path="/literasi" element={<Literasi />} />
        <Route path="/study-assistant" element={<StudyAssistant />} />
        <Route path="/progres" element={<Progres />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App