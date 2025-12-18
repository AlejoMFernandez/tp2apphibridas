import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getUserById } from '../services/auth.services'
import { getTeams } from '../services/teams.service'
import './Auth.css'
import './Teams.css'

const UserProfile = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [usuario, setUsuario] = useState(null)
  const [userTeams, setUserTeams] = useState([])

  useEffect(() => {
    loadUserProfile()
  }, [id])

  const loadUserProfile = () => {
    setLoading(true)
    
    // Cargar datos del usuario
    getUserById(id)
      .then(async res => {
        if (!res.ok) throw await res.json()
        return res.json()
      })
      .then(data => {
        setUsuario(data)
        setLoading(false)
      })
      .catch(err => console.log(err))

  }

  if (loading) {
    return <div className="loading">Cargando perfil...</div>
  }

  if (error) {
    return (
      <div className="auth-container">
        <p className="error">{error}</p>
        <button onClick={() => navigate('/users')} className="btn-secondary">
          Volver a Usuarios
        </button>
      </div>
    )
  }

  if (!usuario) {
    return <div className="error">Usuario no encontrado</div>
  }

  return (
    <div className="teams-container">
      <div className="auth-card" style={{ maxWidth: '800px', margin: '0 auto 2rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '120px', 
            height: '120px', 
            margin: '0 auto 1.5rem',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid #3b82f6',
            backgroundColor: '#f0f0f0'
          }}>
            {usuario.foto ? (
              <img 
                src={usuario.foto} 
                alt={usuario.username || usuario.email}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:4rem;">👤</div>'
                }}
              />
            ) : (
              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem'
              }}>
                👤
              </div>
            )}
          </div>

          <h1 style={{ marginBottom: '0.5rem', fontSize: '2rem' }}>
            {usuario.username || 'Usuario'}
          </h1>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>
            📧 {usuario.email}
          </p>

          {usuario.bio && (
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '1.5rem'
            }}>
              <p style={{ 
                fontStyle: 'italic', 
                color: '#555',
                lineHeight: '1.6',
                margin: 0
              }}>
                "{usuario.bio}"
              </p>
            </div>
          )}

          {usuario.createdAt && (
            <p style={{ color: '#888', fontSize: '0.9rem' }}>
              📅 Miembro desde: {new Date(usuario.createdAt).toLocaleDateString('es-ES')}
            </p>
          )}

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem' }}>
            <button 
              onClick={() => navigate('/users')} 
              className="btn-secondary"
            >
              ← Volver a Usuarios
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default UserProfile
