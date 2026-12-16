import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import api from '../api/client'

const MOCK = import.meta.env.VITE_MOCK === 'true'
const DEMO = [
  { id: 1, nom: 'Paracétamol 500 mg', quantite: 120 },
  { id: 2, nom: 'Amoxicilline 1 g', quantite: 8 },
  { id: 3, nom: 'Ibuprofène 400 mg', quantite: 0 },
  { id: 4, nom: 'Vitamine C 1000 mg', quantite: 45 },
]
const aujourdhui = () => new Date().toISOString().slice(0, 10)

export default function MouvementStock() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [stocks, setStocks] = useState([])
  const [medId, setMedId] = useState(id)
  const [type, setType] = useState(params.get('type') === 'sortie' ? 'sortie' : 'entree')
  const [quantite, setQuantite] = useState('')
  const [date, setDate] = useState(aujourdhui())
  const [motif, setMotif] = useState('')
  const [historique, setHistorique] = useState([])
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState('')

  useEffect(() => {
    if (MOCK) return setStocks(DEMO)
    api.get('/stocks')
      .then((res) => setStocks(res.data.map((s) => ({ id: s.id, nom: s.medicament.nom_commercial, quantite: s.quantite }))))
      .catch(() => setErreur('Impossible de charger les médicaments.'))
  }, [])

  const produit = stocks.find((s) => String(s.id) === String(medId))

  async function valider(e) {
    e.preventDefault()
    setErreur(''); setSucces('')
    const q = Number(quantite)
    if (!produit) return setErreur('Choisissez un médicament.')
    if (!q || q <= 0) return setErreur('Entrez une quantité supérieure à 0.')
    if (type === 'sortie' && q > produit.quantite) {
      return setErreur(`Sortie impossible : il ne reste que ${produit.quantite} en stock.`)
    }
    try {
      if (!MOCK) await api.post(`/stocks/${medId}/mouvements`, { type, quantite: q, date, motif })
      const nouvelle = type === 'entree' ? produit.quantite + q : produit.quantite - q
      setStocks(stocks.map((s) => (s.id === produit.id ? { ...s, quantite: nouvelle } : s)))
      setHistorique([{ date, nom: produit.nom, type, quantite: q, motif: motif || '—' }, ...historique])
      setQuantite(''); setMotif('')
      setSucces('Mouvement enregistré.')
    } catch {
      setErreur("L'enregistrement a échoué. Réessayez.")
    }
  }

  return (
    <>
      <p><Link to="/stock" className="retour">← Retour au stock</Link></p>
      <h1 className="page-titre">Nouveau mouvement de stock</h1>
      <p className="page-sous-titre">Chaque mouvement est ajouté à l'historique du médicament.</p>

      <form className="carte" onSubmit={valider}>
        <h3>Informations du mouvement</h3>

        <label className="champ">Médicament</label>
        <select value={medId} onChange={(e) => setMedId(e.target.value)}>
          {stocks.map((s) => <option key={s.id} value={s.id}>{s.nom}</option>)}
        </select>
        {produit && <p className="vide">En stock actuellement : <strong>{produit.quantite}</strong></p>}

        <label className="champ">Type de mouvement</label>
        <div className="choix-type">
          <label><input type="radio" checked={type === 'entree'} onChange={() => setType('entree')} /> Entrée</label>
          <label><input type="radio" checked={type === 'sortie'} onChange={() => setType('sortie')} /> Sortie</label>
        </div>

        <label className="champ">Quantité</label>
        <input type="number" min="1" value={quantite} onChange={(e) => setQuantite(e.target.value)} />

        <label className="champ">Date du mouvement</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

        <label className="champ">Motif / commentaire</label>
        <textarea rows="3" value={motif} onChange={(e) => setMotif(e.target.value)} placeholder="Ex. réapprovisionnement, vente, produit périmé" />

        {erreur && <p className="erreur">{erreur}</p>}
        {succes && <p className="succes">{succes}</p>}
        <div className="actions">
          <button type="submit" className="btn btn-vert">Enregistrer le mouvement</button>
          <button type="button" className="btn-lien" onClick={() => navigate('/stock')}>Annuler</button>
        </div>
      </form>

      {historique.length > 0 && (
        <>
          <h3>Mouvements de cette session</h3>
          <table>
            <thead><tr><th>Date</th><th>Médicament</th><th>Type</th><th>Quantité</th><th>Motif</th></tr></thead>
            <tbody>
              {historique.map((h, i) => (
                <tr key={i}>
                  <td>{h.date}</td><td>{h.nom}</td>
                  <td><span className={`badge ${h.type === 'entree' ? 'ok' : 'faible'}`}>{h.type === 'entree' ? 'ENTRÉE' : 'SORTIE'}</span></td>
                  <td>{h.quantite}</td><td>{h.motif}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </>
  )
}
