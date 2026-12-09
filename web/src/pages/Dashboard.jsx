import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  return (
    <div className="carte">
      <h2>Bienvenue, {user.nom}</h2>
      <p>Rôle : {user.role}</p>
      {/* TODO : afficher des indicateurs (ruptures, réservations en attente) via l'API */}
    </div>
  )
}
