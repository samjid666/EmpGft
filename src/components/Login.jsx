import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginEmployee, loginAdmin, showRegistrationForm } from '../store/features/auth/authSlice'
import { fetchEmployees } from '../store/features/employees/employeesSlice'
import EmployeeRegistration from './EmployeeRegistration'
import '../styles/Login.css'

// Dummy credentials
const DUMMY_EMPLOYEES = [
  { id: 'emp001', username: 'john.doe', password: 'emp123', email: 'john.doe@company.com' },
  { id: 'emp002', username: 'jane.smith', password: 'emp123', email: 'jane.smith@company.com' },
  { id: 'emp003', username: 'mike.johnson', password: 'emp123', email: 'mike.johnson@company.com' },
  { id: 'emp004', username: 'sarah.williams', password: 'emp123', email: 'sarah.williams@company.com' },
  { id: 'emp005', username: 'alex.brown', password: 'emp123', email: 'alex.brown@company.com' },
  { id: 'emp006', username: 'newuser', password: 'emp123', email: 'newuser@company.com' }, // New user for registration
]

const DUMMY_ADMINS = [
  { id: 'admin001', username: 'admin', password: 'admin123', email: 'admin@company.com', name: 'Administrator' },
  { id: 'admin002', username: 'superadmin', password: 'admin@123', email: 'superadmin@company.com', name: 'Super Admin' },
]

function Login()
{
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const error = useSelector((state) => state.auth.error)
  const showRegistration = useSelector((state) => state.auth.showRegistration)
  const newEmployeeData = useSelector((state) => state.auth.newEmployeeData)

  const [loginMode, setLoginMode] = useState(null) // 'employee', 'admin', or null
  const [employeeUsername, setEmployeeUsername] = useState('')
  const [employeePassword, setEmployeePassword] = useState('')
  const [adminUsername, setAdminUsername] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [loginError, setLoginError] = useState('')

  // Fetch employees on component mount
  useEffect(() =>
  {
    dispatch(fetchEmployees())
  }, [dispatch])

  const handleEmployeeLogin = async () =>
  {
    setLoginError('')

    if (!employeeUsername.trim())
    {
      setLoginError('Please enter username')
      return
    }

    if (!employeePassword.trim())
    {
      setLoginError('Please enter password')
      return
    }

    setLoading(true)

    try
    {
      // Fetch registered employees first and attempt direct authentication
      const response = await fetch('http://localhost:3000/employees')
      const registeredEmployees = await response.json()

      const registeredEmployee = registeredEmployees.find(
        (e) => e.username === employeeUsername && e.password === employeePassword
      )

      if (registeredEmployee)
      {
        // Direct login for already registered employee
        dispatch(
          loginEmployee({
            id: registeredEmployee.id,
            username: registeredEmployee.username,
            name: registeredEmployee.name,
            email: registeredEmployee.email,
            department: registeredEmployee.department,
            phone: registeredEmployee.phone,
            designation: registeredEmployee.designation,
          })
        )

        setTimeout(() =>
        {
          navigate('/employee')
          setLoading(false)
        }, 500)
        return
      }

      // If not found in registered DB, check dummy list to allow demo users and registration
      const demoEmployee = DUMMY_EMPLOYEES.find(
        (e) => e.username === employeeUsername && e.password === employeePassword
      )

      if (!demoEmployee)
      {
        setLoginError('Invalid username or password')
        setEmployeePassword('')
        setLoading(false)
        return
      }

      // New demo employee - check if email exists in DB
      const isRegistered = registeredEmployees.some((e) => e.email === demoEmployee.email)

      if (!isRegistered)
      {
        // New employee - show registration form (include password)
        dispatch(
          showRegistrationForm({
            username: demoEmployee.username,
            email: demoEmployee.email,
            password: demoEmployee.password,
          })
        )
        setLoading(false)
        return
      }

      // fallback
      setTimeout(() =>
      {
        navigate('/employee')
        setLoading(false)
      }, 500)
    } catch (err)
    {
      console.error('Login error:', err)
      setLoginError('Login failed. Please try again.')
      setLoading(false)
    }
  }

  const handleAdminLogin = async () =>
  {
    setLoginError('')

    if (!adminUsername.trim())
    {
      setLoginError('Please enter username')
      return
    }

    if (!adminPassword.trim())
    {
      setLoginError('Please enter password')
      return
    }

    setLoading(true)

    try
    {
      // Check credentials against dummy data
      const admin = DUMMY_ADMINS.find(
        (a) => a.username === adminUsername && a.password === adminPassword
      )

      if (!admin)
      {
        setLoginError('Invalid username or password')
        setAdminPassword('')
        setLoading(false)
        return
      }

      dispatch(
        loginAdmin({
          id: admin.id,
          username: admin.username,
          name: admin.name,
          email: admin.email,
        })
      )

      setTimeout(() =>
      {
        navigate('/admin')
        setLoading(false)
      }, 500)
    } catch (err)
    {
      console.error('Login error:', err)
      setLoginError('Login failed. Please try again.')
      setLoading(false)
    }
  }

  return showRegistration && newEmployeeData ? (
    <EmployeeRegistration username={newEmployeeData.username} email={newEmployeeData.email} password={newEmployeeData.password} />
  ) : (
    <div className="login-container">
      {/* Background */}


      {/* Main Content */}
      <div className="login-content">
        {/* Logo Section */}
        {!loginMode && (
          <div className="login-main">
            <div className="login-logo">
              <div className="logo-icon">🎁</div>
              <h1>Gift Portal</h1>
              <p>Employee Gift Selection System</p>
            </div>

            <div className="login-options">
              <button
                className="login-card"
                onClick={() => setLoginMode('employee')}
              >
                <div className="card-icon">👥</div>
                <div className="card-info">
                  <h2>Employee Login</h2>
                  <p>Login with your credentials</p>
                </div>
              </button>

              <button
                className="login-card"
                onClick={() => setLoginMode('admin')}
              >
                <div className="card-icon">👨‍💼</div>
                <div className="card-info">
                  <h2>Admin Login</h2>
                  <p>View all employee selections</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Employee Login Form */}
        {loginMode === 'employee' && (
          <div className="login-form employee-form">
            <button
              className="back-btn"
              onClick={() =>
              {
                setLoginMode(null)
                setEmployeeUsername('')
                setEmployeePassword('')
                setLoginError('')
              }}
            >
              ← Back
            </button>

            <div className="form-header">
              <div className="form-icon">👥</div>
              <h2>Employee Login</h2>
              <p>Enter your credentials to proceed</p>
            </div>

            <div className="form-content">
              {loginError && <div className="error-message">{loginError}</div>}

              <label htmlFor="emp-username">Username:</label>
              <input
                id="emp-username"
                type="text"
                value={employeeUsername}
                onChange={(e) => setEmployeeUsername(e.target.value)}
                onKeyPress={(e) =>
                {
                  if (e.key === 'Enter') handleEmployeeLogin()
                }}
                className="form-input"
                placeholder="Enter your username"
              />

              <label htmlFor="emp-password">Password:</label>
              <input
                id="emp-password"
                type="password"
                value={employeePassword}
                onChange={(e) => setEmployeePassword(e.target.value)}
                onKeyPress={(e) =>
                {
                  if (e.key === 'Enter') handleEmployeeLogin()
                }}
                className="form-input"
                placeholder="Enter your password"
              />

              <button
                className="login-btn"
                onClick={handleEmployeeLogin}
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>
          </div>
        )}

        {/* Admin Login Form */}
        {loginMode === 'admin' && (
          <div className="login-form admin-form">
            <button
              className="back-btn"
              onClick={() =>
              {
                setLoginMode(null)
                setAdminUsername('')
                setAdminPassword('')
                setLoginError('')
              }}
            >
              ← Back
            </button>

            <div className="form-header">
              <div className="form-icon">🔐</div>
              <h2>Admin Login</h2>
              <p>Enter your credentials to continue</p>
            </div>

            <div className="form-content">
              {loginError && <div className="error-message">{loginError}</div>}

              <label htmlFor="admin-username">Username:</label>
              <input
                id="admin-username"
                type="text"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                onKeyPress={(e) =>
                {
                  if (e.key === 'Enter') handleAdminLogin()
                }}
                className="form-input"
                placeholder="Enter admin username"
              />

              <label htmlFor="admin-password">Password:</label>
              <input
                id="admin-password"
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                onKeyPress={(e) =>
                {
                  if (e.key === 'Enter') handleAdminLogin()
                }}
                className="form-input"
                placeholder="Enter admin password"
              />

              <button
                className="login-btn"
                onClick={handleAdminLogin}
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && <div className="error-message">{error}</div>}
    </div>
  )
}

export default Login
