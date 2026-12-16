import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const MENU_PHARMACIEN = [
  { to: '/', label: 'Tableau de bord', fin: true },
  { to: '/stock', label: 'Stock' },
  { to: '/reservations', label: 'Réservations' },
  { to: '/paiements', label: 'Paiements & factures' },
  { to: '/alertes', label: 'Alertes' },
  { to: '/profil', label: 'Profil pharmacie' },
]
const MENU_ADMIN = [
  { to: '/', label: 'Tableau de bord', fin: true },
  { to: '/gardes', label: 'Gardes' },
  { to: '/stats', label: 'Statistiques' },
]

function initiales(nom = '') {
  return nom.split(' ').map((m) => m[0]).join('').slice(0, 2).toUpperCase()
}

export default function Layout() {
  const { user, logout } = useAuth()

  // Page de connexion : pas de menu latéral
  if (!user) return <Outlet />

  const menu = user.role === 'admin' ? MENU_ADMIN : MENU_PHARMACIEN

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo"><div className="logo-icone" /><span className="logo-nom">PharmaGarde</span></div>
        <div className="logo-sous">{user.role === 'admin' ? 'ESPACE ADMINISTRATEUR' : 'ESPACE PHARMACIEN'}</div>
        <nav className="menu">
          {menu.map((m) => (
            <NavLink key={m.to} to={m.to} end={m.fin} className={({ isActive }) => (isActive ? 'actif' : '')}>
              {m.label}
            </NavLink>
          ))}
        </nav>
        <div className="pharmacie">Pharmacie du Centre<small>Compte vérifié</small></div>
      </aside>
      <div className="contenu">
        <div className="topbar">
          <button className="lien-bouton" onClick={logout}>Déconnexion</button>
          <div className="avatar">{initiales(user.nom)}</div>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
