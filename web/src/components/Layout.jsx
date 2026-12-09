import { Link, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { user, logout } = useAuth()
  return (
    <>
      <nav>
        <strong style={{ color: '#fff' }}>PharmaGarde</strong>
        <Link to="/">Accueil</Link>
        {user?.role === 'pharmacien' && <Link to="/stock">Stock</Link>}
        {user?.role === 'pharmacien' && <Link to="/reservations">Réservations</Link>}
        {user?.role === 'admin' && <Link to="/gardes">Gardes</Link>}
        {user?.role === 'admin' && <Link to="/stats">Statistiques</Link>}
        <span className="spacer" />
        {user ? <button onClick={logout}>Déconnexion ({user.nom})</button> : <Link to="/login">Connexion</Link>}
      </nav>
      <main><Outlet /></main>
    </>
  )
}
