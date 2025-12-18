import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-header">
        <h1>⚽ Bienvenido a GOALDEMY</h1>
        <p className="home-subtitle">
          Tu plataforma para gestionar equipos y jugadores de la Champions League 2024
        </p>
      </div>

      <div className="quick-access-grid">
        <Link to="/teams" className="access-card teams-card">
          <div className="access-icon">🏆</div>
          <h2>Teams</h2>
          <p>Explora y gestiona los equipos de la Champions League. Crea, edita y visualiza información detallada de cada club.</p>
          <span className="access-arrow">→</span>
        </Link>

        <Link to="/players" className="access-card players-card">
          <div className="access-icon">👤</div>
          <h2>Players</h2>
          <p>Descubre los jugadores más destacados. Consulta estadísticas, posiciones y perfiles completos.</p>
          <span className="access-arrow">→</span>
        </Link>

        <Link to="/users" className="access-card users-card">
          <div className="access-icon">👥</div>
          <h2>Usuarios</h2>
          <p>Conecta con otros usuarios de GOALDEMY. Explora perfiles y comparte tu pasión por el fútbol.</p>
          <span className="access-arrow">→</span>
        </Link>
      </div>

      <div className="home-stats">
        <div className="stat-item">
          <span className="stat-number">32</span>
          <span className="stat-label">Equipos</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">500+</span>
          <span className="stat-label">Jugadores</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">⚽</span>
          <span className="stat-label">Champions League</span>
        </div>
      </div>
    </div>
  )
}

export default Home
