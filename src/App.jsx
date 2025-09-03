import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* redirige / al login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* rutas principales */}
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />

        {/* cualquier otra ruta -> vuelve al login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
