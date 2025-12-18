import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authRegister } from '../services/auth.services'
import './Auth.css'

const Register = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [username, setUsername] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleRegister = () => {
    authRegister({ email, password, passwordConfirm, username })
      .then(async res => {
        if (!res.ok) {
          throw await res.json()
        }
        return res.json()
      })
      .then(() => {
        navigate("/login")
      })
      .catch((err) => setError(err.message))
  }

  return (
    <div className='auth-container'>
      <div className='auth-card'>
        <h1>⚽ Registro</h1>
        <p className='auth-subtitle'>Únete a GOALDEMY</p>
        
        {error.length > 0 && <p className='error'>{error}</p>}
        
        <div className='auth-form'>
          <div className='form-group'>
            <label>Nombre de usuario (opcional)</label>
            <input 
              onChange={(e) => setUsername(e.target.value)} 
              type="text" 
              placeholder='Ingresar nombre'
            />
          </div>

          <div className='form-group'>
            <label>Email</label>
            <input 
              onChange={(e) => setEmail(e.target.value)} 
              type="email" 
              placeholder='Ingresar email'
            />
          </div>
          
          <div className='form-group'>
            <label>Contraseña</label>
            <input 
              onChange={(e) => setPassword(e.target.value)} 
              type="password" 
              placeholder='Ingresar Pass'
            />
          </div>

          <div className='form-group'>
            <label>Confirmar contraseña</label>
            <input 
              onChange={(e) => setPasswordConfirm(e.target.value)} 
              type="password" 
              placeholder='Repetir Pass'
            />
          </div>
          
          <button onClick={handleRegister} className='btn-primary'>
            Registrarse
          </button>
        </div>
        
        <div className='auth-links'>
          <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Register
