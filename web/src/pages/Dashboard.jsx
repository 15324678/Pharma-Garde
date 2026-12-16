import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  return (
    <>
      <h1 className="page-titre">Tableau de bord</h1>
      <p className="page-sous-titre">Bienvenue, {user.nom}</p>
      {/* TODO : indicateurs (réservations à traiter, ruptures, encaissements) */}
    </>
  )
}
