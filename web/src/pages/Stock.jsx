import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/client'

const MOCK = import.meta.env.VITE_MOCK === 'true'
const DEMO = [
  { id: 1, medicament: { nom_commercial: 'Paracétamol 500 mg' }, quantite: 120, seuil_alerte: 20, prix: 500, date_peremption: '2027-08-01' },
  { id: 2, medicament: { nom_commercial: 'Amoxicilline 1 g' }, quantite: 8, seuil_alerte: 15, prix: 1800, date_peremption: '2027-03-15' },
  { id: 3, medicament: { nom_commercial: 'Ibuprofène 400 mg' }, quantite: 0, seuil_alerte: 10, prix: 700, date_peremption: '2027-06-30' },
  { id: 4, medicament: { nom_commercial: 'Vitamine C 1000 mg' }, quantite: 45, seuil_alerte: 10, prix: 1200, date_peremption: '2027-01-10' },
]

function etat(s) {
  const jours = (new Date(s.date_peremption) - new Date()) / 86400000
  if (s.quantite === 0) return { cle: 'rupture', libelle: 'RUPTURE' }
  if (s.quantite <= s.seuil_alerte) return { cle: 'faible', libelle: 'STOCK FAIBLE' }
  if (jours < 90) return { cle: 'peremption', libelle: 'PÉREMPTION PROCHE' }
  return { cle: 'ok', libelle: 'EN STOCK' }
}

export default function Stock() {
  const [stocks, setStocks] = useState([])
  const [recherche, setRecherche] = useState('')
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    if (MOCK) return setStocks(DEMO)
    api.get('/stocks').then((res) => setStocks(res.data)).catch(() => setErreur('Impossible de charger le stock.'))
  }, [])

  const affiches = stocks.filter((s) =>
    s.medicament?.nom_commercial.toLowerCase().includes(recherche.toLowerCase())
  )
  const nbRuptures = stocks.filter((s) => etat(s).cle === 'rupture').length
  const nbFaibles = stocks.filter((s) => etat(s).cle === 'faible').length

  return (
    <>
      <h1 className="page-titre">Stock</h1>
      <p className="page-sous-titre">Liste du stock de la pharmacie</p>

      <div className="compteurs">
        <div className="compteur"><strong>{stocks.length}</strong><span>Références</span></div>
        <div className="compteur"><strong>{nbFaibles}</strong><span>Stock faible</span></div>
        <div className="compteur"><strong>{nbRuptures}</strong><span>Ruptures</span></div>
      </div>

      <input
        className="recherche"
        placeholder="Rechercher un médicament…"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {erreur && <p className="erreur">{erreur}</p>}
      <table>
        <thead>
          <tr><th>Médicament</th><th>Quantité</th><th>Prix (FCFA)</th><th>Péremption</th><th>État</th><th>Action</th></tr>
        </thead>
        <tbody>
          {affiches.map((s) => {
            const e = etat(s)
            return (
              <tr key={s.id}>
                <td><Link to={`/stock/${s.id}`}>{s.medicament.nom_commercial}</Link></td>
                <td>{s.quantite}</td>
                <td>{s.prix}</td>
                <td>{s.date_peremption}</td>
                <td><span className={`badge ${e.cle}`}>{e.libelle}</span></td>
                <td><Link className="btn-petit" to={`/stock/${s.id}/mouvement`}>Entrée / Sortie</Link></td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {affiches.length === 0 && <p className="vide">Aucun médicament trouvé.</p>}
    </>
  )
}
