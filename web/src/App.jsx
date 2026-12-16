import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Stock from './pages/Stock'
import MouvementStock from './pages/MouvementStock'
import FicheMedicament from './pages/FicheMedicament'
import Reservations from './pages/Reservations'
import ReservationDetail from './pages/ReservationDetail'
import Paiements from './pages/Paiements'
import Alertes from './pages/Alertes'
import ProfilPharmacie from './pages/ProfilPharmacie'
import Parametres from './pages/Parametres'
import Aide from './pages/Aide'
import Gardes from './pages/Gardes'
import Stats from './pages/Stats'

const pharm = (el) => <ProtectedRoute roles={['pharmacien']}>{el}</ProtectedRoute>
const admin = (el) => <ProtectedRoute roles={['admin']}>{el}</ProtectedRoute>

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/stock" element={pharm(<Stock />)} />
        <Route path="/stock/:id/mouvement" element={pharm(<MouvementStock />)} />
        <Route path="/stock/:id" element={pharm(<FicheMedicament />)} />
        <Route path="/reservations" element={pharm(<Reservations />)} />
        <Route path="/reservations/:id" element={pharm(<ReservationDetail />)} />
        <Route path="/paiements" element={pharm(<Paiements />)} />
        <Route path="/alertes" element={pharm(<Alertes />)} />
        <Route path="/profil" element={pharm(<ProfilPharmacie />)} />
        <Route path="/parametres" element={<ProtectedRoute><Parametres /></ProtectedRoute>} />
        <Route path="/aide" element={<ProtectedRoute><Aide /></ProtectedRoute>} />
        <Route path="/gardes" element={admin(<Gardes />)} />
        <Route path="/stats" element={admin(<Stats />)} />
      </Route>
    </Routes>
  )
}
