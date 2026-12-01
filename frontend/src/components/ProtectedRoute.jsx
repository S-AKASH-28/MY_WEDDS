
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem('myWeddsToken')
  const userData = localStorage.getItem('myWeddsUser')

  if (!token || !userData) {
    return <Navigate to="/login" replace />
  }

  let user

  try {
    user = JSON.parse(userData)
  } catch {
    localStorage.removeItem('myWeddsToken')
    localStorage.removeItem('myWeddsUser')
    return <Navigate to="/login" replace />
  }

  if (user.role !== allowedRole) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
