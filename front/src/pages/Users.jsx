import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllUsers } from '../services/auth.services'
import './Teams.css'

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = () => {
    setLoading(true)
    getAllUsers()
      .then(async res => {
        if (!res.ok) throw await res.json()
        return res.json()
      })
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message || "Error al cargar usuarios")
        setLoading(false)
      })
  }

  const filteredUsers = users.filter(user => 
    (user.username?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (user.email?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (user.bio?.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  if (loading) return <div className="loading">Cargando usuarios...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="teams-container">
      <div className="teams-header">
        <h1>👥 Usuarios de GOALDEMY</h1>
        <p style={{ color: '#888', fontSize: '0.95rem' }}>
          Explora los perfiles de otros usuarios
        </p>
      </div>

    <div className="filter-section">
        <label>🔍 Buscar:</label>
            <input
            type="text"
            placeholder="🔍 Buscar por nombre, email o biografía..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="filter-input"
            />
      </div>

      <div className="teams-grid">
        {filteredUsers.map(user => (
          <div key={user._id} className="team-card" style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              margin: '0 auto 1rem',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '3px solid #3b82f6',
              backgroundColor: '#f0f0f0'
            }}>
              {user.foto ? (
                <img 
                  src={user.foto} 
                  alt={user.username || user.email}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem;">👤</div>'
                  }}
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem'
                }}>
                  👤
                </div>
              )}
            </div>
            
            <h3 style={{ marginBottom: '0.5rem' }}>
              {user.username || 'Usuario'}
            </h3>
            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              {user.email}
            </p>
            {user.bio && (
              <p style={{ 
                color: '#888', 
                fontSize: '0.85rem', 
                fontStyle: 'italic',
                marginBottom: '1rem',
                lineHeight: '1.4',
                maxHeight: '3em',
                overflow: 'hidden'
              }}>
                {user.bio.length > 80 ? user.bio.substring(0, 80) + '...' : user.bio}
              </p>
            )}
            
            <div className="team-actions">
              <Link to={`/users/${user._id}`} className="btn-view">
                Ver Perfil
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="no-data">
          <p>No se encontraron usuarios</p>
        </div>
      )}

      {users.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: '2rem', color: '#888' }}>
          Mostrando {filteredUsers.length} de {users.length} usuarios
        </div>
      )}
    </div>
  )
}

export default Users
