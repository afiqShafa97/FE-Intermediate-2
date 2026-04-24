import { HashRouter, Route, Routes } from 'react-router'

import Beranda from './pages/Beranda'
import DaftarSaya from './pages/Daftar_Saya'
import Login from './pages/Login'
import Profile from './pages/Profile'
import RatingSaya from './pages/Rating_Saya'
import Register from './pages/Register'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Beranda />} />
        <Route path="/register" element={<Register />} />
        <Route path="/daftar-saya" element={<DaftarSaya />} />
        <Route path="/rating-saya" element={<RatingSaya />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </HashRouter>
  )
}

export default App
