import { HashRouter, Routes, Route } from "react-router";

import Beranda from './pages/Beranda'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import DaftarSaya from './pages/Daftar_Saya'

function App() {
  
    return (
      <HashRouter>
      <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Beranda />} />
          <Route path="/register" element={<Register />} />
          <Route path="/daftar-saya" element={<DaftarSaya />} />
          <Route path="/profile" element={<Profile />} />
      </Routes>
      </HashRouter>
  );
};

export default App
