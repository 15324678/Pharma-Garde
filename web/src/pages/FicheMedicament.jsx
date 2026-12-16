import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api/client'

const MOCK = import.meta.env.VITE_MOCK === 'true'
const mouvementsDemo = [
  { date: '06/12/2026', type: 'entree', quantite: 20, motif: 'Approvisionnement', utilisateur: 'A. C.' },
  { date: '04/12/2026', type: 'sortie', quantite: 8, motif: 'Réservations', utilisateur: 'A. C.' },
  { date: '01/12/2026', type: 'entree', quantite: 10, motif: 'Approvisionnement', utilisateur: 'A. C.' },
]
const DEMO = {
  1: { nom: 'Paracétamol 500 mg', dci: 'Paracétamol', presentation: 'Boîte de 16 comprimés', quantite: 12, seuil_alerte: 10 },
  2: { nom: 'Amoxicilline 1 g', dci: 'Amoxicilline', presentation: 'Boîte de 12 gélules', quantite: 8, seuil_alerte: 15 },
  3: { nom: 'Ibuprofène 400 mg', dci: 'Ibuprofène', presentation: 'Boîte de 30 comprimés', quantite: 0, seuil_alerte: 10 },
  4: { nom: 'Vitamine C 1000 mg', dci: 'Acide ascorbique', presentation: 'Tube de 20 comprimés effervescents', quantite: 45, seuil_alerte: 10 },
}

export default function FicheMedicament() {
  const { id } = useParams()
  const [m, setM] = useState(null)
  const [erreur, setErreur] = useState('')
  const [edition, setEdition] = useState(false)
  const [seuil, setSeuil] = useState('')

  useEffect(() => {
    if (MOCK) {
      const d = DEMO[id]
      return d ? (setM({ ...d, mouvements: mouvementsDemo }), setSeuil(d.seuil_alerte)) : setErreur('Médicament introuvable.')
    }
    api.get(`/stocks/${id}`).then((res) => {
      const s = res.data
      setM({
        nom: s.medicament.nom_commercial, dci: s.medicament.dci,
        presentation: s.medicament.presentation ?? s.medicament.conditionnement,
        quantite: s.quantite, seuil_alerte: s.seuil_alerte, mouvements: s.mouvements ?? [],
      })
      setSeuil(s.seuil_alerte)
    }).catch(() => setErreur('Médicament introuvable.'))
  }, [id])

  async function enregistrerSeuil() {
    const valeur = Number(seuil)
    if (Number.isNaN(valeur) || valeur < 0) return setErreur('Entrez un seuil valide.')
    try {
      if (!MOCK) await api.put(`/stocks/${id}`, { seuil_alerte: valeur })
      setM({ ...m, seuil_alerte: valeur })
      setEdition(false); setErreur('')
    } catch {
      setErreur("Le seuil n'a pas pu être modifié.")
    }
  }

  if (erreur && !m) return <p className="erreur">{erreur}</p>
  if (!m) return <p>Chargement…</p>

  return (
    <>
      <p><Link to="/stock" className="retour">← Retour au stock</Link></p>
      <h1 className="page-titre">Stock</h1>
      <p className="page-sous-titre">Fiche médicament et historique des mouvements</p>

      <h2 style={{ margin: '0 0 4px' }}>{m.nom}</h2>
      <p className="page-sous-titre" style={{ margin: '0 0 20px' }}>Détail du produit présent dans votre stock.</p>

      <div className="grille">
        <div className="carte">
          <h3>Informations du médicament</h3>
          <p>DCI : {m.dci}</p>
          <p>Présentation : {m.presentation}</p>
          <p>Stock actuel : {m.quantite} boîtes</p>
          <p>Seuil d'alerte : {m.seuil_alerte} boîtes</p>
        </div>

        <div className="carte">
          <h3>Actions rapides</h3>
          <Link className="btn btn-vert action-bloc" to={`/stock/${id}/mouvement?type=entree`}>Entrée de stock</Link>
          <Link className="action-lien" to={`/stock/${id}/mouvement?type=sortie`}>Sortie de stock</Link>
          {edition ? (
            <div>
              <input type="number" min="0" value={seuil} onChange={(e) => setSeuil(e.target.value)} />
              <div className="actions">
                <button className="btn btn-vert" onClick={enregistrerSeuil}>Enregistrer</button>
                <button className="btn-lien" onClick={() => { setEdition(false); setSeuil(m.seuil_alerte) }}>Annuler</button>
              </div>
            </div>
          ) : (
            <button className="action-lien" onClick={() => setEdition(true)}>Modifier le seuil</button>
          )}
          {erreur && <p className="erreur">{erreur}</p>}
        </div>
      </div>

      <h3>Historique des mouvements</h3>
      <table>
        <thead><tr><th>Date</th><th>Type</th><th>Quantité</th><th>Motif</th><th>Utilisateur</th></tr></thead>
        <tbody>
          {m.mouvements.map((h, i) => (
            <tr key={i}>
              <td>{h.date}</td>
              <td>{h.type === 'entree' ? 'Entrée' : 'Sortie'}</td>
              <td>{h.type === 'entree' ? '+' : '-'}{h.quantite}</td>
              <td>{h.motif}</td>
              <td>{h.utilisateur}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
