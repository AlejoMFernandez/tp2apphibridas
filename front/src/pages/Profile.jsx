import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProfile, updateProfile } from '../services/auth.services'
import { uselogin } from '../contexts/session.context'
import './Auth.css'

const Profile = () => {
  const navigate = useNavigate()
  const onLogin = uselogin()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [usuario, setUsuario] = useState({
    email: '',
    username: '',
    bio: '',
    foto: ''
  })

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = () => {
    setLoading(true)
    getProfile()
      .then(async res => {
        if (!res.ok) throw await res.json()
        return res.json()
      })
      .then(data => {
        setUsuario({
          email: data.email || '',
          username: data.username || '',
          bio: data.bio || '',
          foto: data.foto || ''
        })
        setLoading(false)
      })
      .catch(err => console.log(err))
  }

  const handleChange = (e) => {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading(true)

    updateProfile(usuario)
      .then(async res => {
        if (!res.ok) throw await res.json()
        return res.json()
      })
      .then(data => {
        // Actualizar el localStorage con los nuevos datos
        const token = localStorage.getItem('token')
        onLogin(token, data)
        setSuccess("Perfil actualizado correctamente")
        setLoading(false)
      })
      .catch(err => console.log(err))
  }

  if (loading && !usuario.email) {
    return <div className="loading">Cargando perfil...</div>
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Mi Perfil</h1>
        </div>

        {error && <p className="error">{error}</p>}
        {success && (
          <div style={{
            padding: '1rem',
            backgroundColor: '#10b981',
            color: 'white',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={usuario.email}
              onChange={handleChange}
              disabled
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            />
            <small style={{ color: '#888', fontSize: '0.85rem' }}>
              El email no se puede modificar
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="username">Nombre de Usuario</label>
            <input
              type="text"
              id="username"
              name="username"
              value={usuario.username}
              onChange={handleChange}
              placeholder="Tu nombre de usuario"
            />
          </div>

          <div className="form-group">
            <label htmlFor="bio">Biografía</label>
            <textarea
              id="bio"
              name="bio"
              value={usuario.bio}
              onChange={handleChange}
              placeholder="Cuéntanos sobre ti..."
              rows="4"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '1rem',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor="foto">URL de Foto de Perfil</label>
            <input
              type="url"
              id="foto"
              name="foto"
              value={usuario.foto}
              onChange={handleChange}
              placeholder="https://ejemplo.com/tu-foto.jpg"
            />
          </div>

          {usuario.foto && (
            <div style={{ textAlign: 'center', margin: '1rem 0' }}>
              <img 
                src={usuario.foto} 
                alt="Preview" 
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #3b82f6'
                }}
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
          )}

          <button 
            type="submit" 
            className="btn-view"
            disabled={loading}
          >
            {loading ? 'Guardando...' : 'Guardar Cambios'}
          </button>

          <button 
            type="button" 
            className="btn-secondary"
            onClick={() => navigate('/')}
            style={{
              marginTop: '0.5rem',
              backgroundColor: '#6b7280',
              width: '100%'
            }}
          >
            Volver
          </button>
        </form>
      </div>
    </div>
  )
}

export default Profile
