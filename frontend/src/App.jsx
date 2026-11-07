import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Contact from './pages/Contact'
import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import MenuManager from './pages/admin/MenuManager'
import MenuForm from './pages/admin/MenuForm'
import SettingsForm from './pages/admin/SettingsForm'

function App() {
  return (
    <Routes>
      {/* Public pages share the navbar and footer */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Private owner area: no navbar or footer */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Everything inside this block requires login */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/menu" element={<MenuManager />} />
        <Route path="/admin/menu/new" element={<MenuForm />} />
        <Route path="/admin/menu/:id/edit" element={<MenuForm />} />
        <Route path="/admin/settings" element={<SettingsForm />} />
      </Route>
    </Routes>
  )
}

export default App