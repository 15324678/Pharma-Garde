import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/client'

const DEMO = [
  { id: 'PG-0148', patient: 'Alex M.', statut: 'a_traiter', montant: 2500 },
  { id: 'PG-0147', patient: 'Marie T.', statut: 'confirmee', montant: 6400 },
]
const MOCK = import.meta.env.VITE_MOCK === 'true'
const LIBELLES = { a_traiter: 'À TRAITER', confirmee: 'CONFIRMÉE', refusee: 'REFUSÉE' }

export default function Reservations() {
  const [reservations, setReservations] = useState([])

  useEffect(() => {
    if (MOCK) return setReservations(DEMO)
    api.get('/reservations').then((res) => setReservations(res.data))
  }, [])

  return (
    <>
      <h1 className="page-titre">Réservations</h1>
      <p className="page-sous-titre">Demandes des patients à traiter</p>
      <table>
        <thead><tr><th>N°</th><th>Patient</th><th>Statut</th><th>Montant</th></tr></thead>
        <tbody>
          {reservations.map((r) => (
            <tr key={r.id}>
              <td><Link to={`/reservations/${r.id}`}>{r.id}</Link></td>
              <td>{r.patient}</td>
              <td><span className={`badge ${r.statut.replace('_', '-')}`}>{LIBELLES[r.statut] ?? r.statut}</span></td>
              <td>{r.montant} FCFA</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
