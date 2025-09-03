import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')

  const irAlHome = () => {
    // Podrías validar usuario y contraseña aquí si quisieras
    navigate('/home')
  }

  return (
    <div style={{ padding: 24, maxWidth: 300, margin: '0 auto' }}>
      <h1>Login</h1>

      <div style={{ marginBottom: 12 }}>
        <label>Usuario</label><br />
        <input
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          style={{ width: '100%', padding: 6 }}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>Contraseña</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: 6 }}
        />
      </div>

      <button onClick={irAlHome} style={{ padding: '8px 14px' }}>
        Ir a Home
      </button>
    </div>
  )
}
