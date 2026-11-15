import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Contact from './pages/Contact'
import Reserve from './pages/Reserve'
import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import MenuManager from './pages/admin/MenuManager'
import MenuForm from './pages/admin/MenuForm'
import SettingsForm from './pages/admin/SettingsForm'
import PromotionsManager from './pages/admin/PromotionsManager'
import ReservationsManager from './pages/admin/ReservationsManager'
import MessagesManager from './pages/admin/MessagesManager'

function App() {
  return (
    <Routes>
      {/* Public pages share the navbar and footer */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reserve" element={<Reserve />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Everything inside this block requires login */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/menu" element={<MenuManager />} />
        <Route path="/admin/menu/new" element={<MenuForm />} />
        <Route path="/admin/menu/:id/edit" element={<MenuForm />} />
        <Route path="/admin/settings" element={<SettingsForm />} />
        <Route path="/admin/offers" element={<PromotionsManager />} />
        <Route path="/admin/reservations" element={<ReservationsManager />} />
        <Route path="/admin/messages" element={<MessagesManager />} />
      </Route>
    </Routes>
  )
}

export default App