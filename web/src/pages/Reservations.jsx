import { useEffect, useState } from 'react'
import api from '../api/client'

export default function Reservations() {
  const [reservations, setReservations] = useState([])

  function charger() {
    api.get('/reservations').then((res) => setReservations(res.data))
  }
  useEffect(charger, [])

  async function confirmer(id) {
    await api.put(`/reservations/${id}/confirmer`)
    charger()
  }

  return (
    <>
      <h2>Réservations</h2>
      <table>
        <thead><tr><th>N°</th><th>Statut</th><th>Expire le</th><th>Montant</th><th>Action</th></tr></thead>
        <tbody>
          {reservations.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td><td>{r.statut}</td><td>{r.expire_at}</td><td>{r.montant}</td>
              <td>{r.statut === 'en_attente' && <button onClick={() => confirmer(r.id)}>Confirmer</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
