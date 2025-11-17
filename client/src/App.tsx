import { Routes, Route, Navigate } from 'react-router-dom'
import { useAppSelector } from './store'
import Login from './features/auth/Login'
import Register from './features/auth/Register'
import Dashboard from './features/tasks/Dashboard'

export default function App() {
  const token = useAppSelector(s => s.auth.token)
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={token ? <Dashboard /> : <Navigate to="/login" />} />
    </Routes>
  )
}
