import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/client'

const MOCK = import.meta.env.VITE_MOCK === 'true'
const LIBELLES = { a_traiter: 'À TRAITER', confirmee: 'CONFIRMÉE', refusee: 'REFUSÉE' }

// Données de démonstration (reprises de la maquette Figma)
const DEMO = {
  id: 'PG-0148', statut: 'a_traiter', recue: "aujourd'hui à 09:42", patient: 'Alex M.',
  telephone: '+237 6xx xx xx xx', retrait: 'dans les 2 heures', ordonnance: null,
  medicaments: [{ nom: 'Paracétamol 500 mg · boîte de 16', quantite: '1 boîte', disponibilite: 'stock à confirmer' }],
  historique: [{ texte: 'Demande reçue', heure: '09:42' }],
}

export default function ReservationDetail() {
  const { id } = useParams()
  const [r, setR] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    if (MOCK) return setR({ ...DEMO, id })
    api.get(`/reservations/${id}`).then((res) => setR(res.data)).catch(() => setErreur('Réservation introuvable.'))
  }, [id])

  async function changerStatut(action, nouveauStatut) {
    try {
      if (!MOCK) await api.put(`/reservations/${id}/${action}`)
      setR({ ...r, statut: nouveauStatut })
    } catch {
      setErreur("L'action a échoué. Réessayez.")
    }
  }

  if (erreur && !r) return <p className="erreur">{erreur}</p>
  if (!r) return <p>Chargement…</p>

  const traitee = r.statut !== 'a_traiter'

  return (
    <>
      <h1 className="page-titre">Réservations</h1>
      <p className="page-sous-titre">Détail et traitement d'une demande</p>

      <h2 style={{ margin: '0 0 4px' }}>Réservation {r.id}</h2>
      <p className="page-sous-titre" style={{ margin: '0 0 10px' }}>Reçue {r.recue} · Patient : {r.patient}</p>
      <span className={`badge ${r.statut.replace('_', '-')}`}>{LIBELLES[r.statut]}</span>

      <div className="grille" style={{ marginTop: 24 }}>
        <div>
          <div className="carte">
            <h3>Médicaments demandés</h3>
            {r.medicaments.map((m, i) => (
              <div key={i}>
                <p>{m.nom}</p>
                <p className="vide">Quantité : {m.quantite}</p>
                <p className="vide">Disponibilité : {m.disponibilite}</p>
              </div>
            ))}
          </div>
          <div className="carte">
            <h3>Ordonnance</h3>
            {r.ordonnance
              ? <img src={r.ordonnance} alt="Ordonnance" style={{ maxWidth: '100%' }} />
              : <p className="vide">Aucune ordonnance jointe à cette réservation.</p>}
          </div>
        </div>
        <div>
          <div className="carte">
            <h3>Informations patient</h3>
            <p>{r.patient}</p>
            <p className="vide">{r.telephone}</p>
            <p className="vide">Retrait souhaité : {r.retrait}</p>
          </div>
          <div className="carte">
            <h3>Historique</h3>
            {r.historique.map((h, i) => <p key={i} className="vide">{h.texte} · {h.heure}</p>)}
          </div>
        </div>
      </div>

      {erreur && <p className="erreur">{erreur}</p>}
      <div className="actions">
        <button className="btn btn-vert" disabled={traitee} onClick={() => changerStatut('confirmer', 'confirmee')}>Confirmer la réservation</button>
        <button className="btn btn-orange" disabled={traitee} onClick={() => changerStatut('refuser', 'refusee')}>Refuser</button>
        <button className="btn-lien">Clôturer la réservation</button>
      </div>
    </>
  )
}
