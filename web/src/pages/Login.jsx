import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [erreur, setErreur] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await login(email, password)
      navigate('/')
    } catch {
      setErreur('Email ou mot de passe incorrect.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="carte connexion">
      <h2 style={{ color: 'var(--vert)' }}>PharmaGarde</h2>
      <p className="page-sous-titre">Connexion à l'espace professionnel</p>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
      {erreur && <p className="erreur">{erreur}</p>}
      <button type="submit" className="btn btn-vert" style={{ marginTop: 12, width: '100%' }}>Se connecter</button>
    </form>
  )
}
