import { Outlet, Link } from "react-router-dom"
import { useToken, useUsuario } from "../contexts/session.context"
import './Layout.css'

const Layout = () => {
    const token = useToken()
    const usuario = useUsuario()

    return (
        <div className="layout">
            <nav className="navbar">
                <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem' }}>
                    <div className="nav-brand">
                        <Link to="/">GOALDEMY</Link>
                    </div>
                    <div className="nav-links">
                        {token ? (
                            <>
                                <Link to="/">Inicio</Link>
                                <Link to="/teams">Teams</Link>
                                <Link to="/players">Players</Link>
                                <Link to="/users">Usuarios</Link>
                                <Link to="/profile">Mi Perfil</Link>
                                <Link to="/logout" className="btn-logout">Salir</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/login">Login</Link>
                                <Link to="/register">Registrarse</Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout
