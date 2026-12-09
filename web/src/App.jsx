import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Stock from './pages/Stock'
import Reservations from './pages/Reservations'
import Gardes from './pages/Gardes'
import Stats from './pages/Stats'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/stock" element={<ProtectedRoute roles={['pharmacien']}><Stock /></ProtectedRoute>} />
        <Route path="/reservations" element={<ProtectedRoute roles={['pharmacien']}><Reservations /></ProtectedRoute>} />
        <Route path="/gardes" element={<ProtectedRoute roles={['admin']}><Gardes /></ProtectedRoute>} />
        <Route path="/stats" element={<ProtectedRoute roles={['admin']}><Stats /></ProtectedRoute>} />
      </Route>
    </Routes>
  )
}
