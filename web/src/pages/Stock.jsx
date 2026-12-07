import { useEffect, useState } from 'react'
import api from '../api/client'

export default function Stock() {
  const [stocks, setStocks] = useState([])
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    api.get('/stocks')
      .then((res) => setStocks(res.data))
      .catch(() => setErreur('Impossible de charger le stock.'))
  }, [])

  return (
    <>
      <h2>Gestion du stock</h2>
      {erreur && <p className="erreur">{erreur}</p>}
      <table>
        <thead><tr><th>Médicament</th><th>Quantité</th><th>Prix</th><th>Péremption</th></tr></thead>
        <tbody>
          {stocks.map((s) => (
            <tr key={s.id}>
              <td>{s.medicament?.nom_commercial}</td><td>{s.quantite}</td><td>{s.prix}</td><td>{s.date_peremption}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* TODO : formulaire d'ajout, entrée/sortie de stock, alertes de rupture (GET /stocks/alertes) */}
    </>
  )
}
