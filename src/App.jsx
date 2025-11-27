import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from './store/features/auth/authSlice'
import Login from './components/Login'
import EmployeePanel from './components/EmployeePanel'
import AdminPanel from './components/AdminPanel'
import './App.css'

// Protected Route Component
function ProtectedRoute({ children, requiredRole }) {
  const { isLoggedIn, userRole } = useSelector((state) => state.auth)

  if (!isLoggedIn) {
    return <Navigate to="/" replace />
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />
  }

  return children
}

function App() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoggedIn, userRole, currentUser } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <div className="app-container">
      {/* Navigation Bar - Only show if logged in */}
      {isLoggedIn && (
        <nav className="navbar">
          <div className="nav-content">
            <div className="logo">🎁 Gift Portal</div>
            <div className="nav-info">
              <span className="user-info">
                {currentUser?.name} - {userRole === 'admin' ? 'Administrator' : 'Employee'}
              </span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className={`main-content ${!isLoggedIn ? 'full-height' : ''}`}>
        <Routes>
          {/* Login Page */}
          <Route path="/" element={<Login />} />

          {/* Employee Routes */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute requiredRole="employee">
                <EmployeePanel />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminPanel />
              </ProtectedRoute>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer - Only show if logged in */}
      {isLoggedIn && (
        <footer className="footer">
          <p>&copy; 2025 Employee Gift Portal. All rights reserved.</p>
        </footer>
      )}
    </div>
  )
}

export default App