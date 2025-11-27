import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { completeRegistration } from '../store/features/auth/authSlice'
import { fetchEmployees } from '../store/features/employees/employeesSlice'
import '../styles/EmployeeRegistration.css'

function EmployeeRegistration({ username, email, password }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    fullName: '',
    department: '',
    phone: '',
    designation: '',
  })

  const departments = [
    'Engineering',
    'Marketing',
    'Sales',
    'HR',
    'Finance',
    'Operations',
    'Product Management',
    'Design',
  ]

  const designations = [
    'Junior Associate',
    'Associate',
    'Senior Associate',
    'Lead',
    'Manager',
    'Senior Manager',
    'Director',
    'VP',
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }
    if (!formData.department) {
      newErrors.department = 'Department is required'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits'
    }
    if (!formData.designation) {
      newErrors.designation = 'Designation is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      // Create new employee
      const newEmployee = {
        id: Date.now(),
        username: username,
        password: password || 'emp123',
        email: email,
        name: formData.fullName,
        department: formData.department,
        phone: formData.phone,
        designation: formData.designation,
        selectedGifts: [],
        registeredAt: new Date().toISOString(),
      }

      // Add to database
      const response = await fetch('http://localhost:3000/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newEmployee),
      })

      if (!response.ok) throw new Error('Registration failed')

      const savedEmployee = await response.json()

      // Complete registration
      dispatch(
        completeRegistration({
          id: savedEmployee.id,
          username: savedEmployee.username,
          email: savedEmployee.email,
          name: savedEmployee.name,
          department: savedEmployee.department,
          phone: savedEmployee.phone,
          designation: savedEmployee.designation,
        })
      )

      // Refresh employees list
      dispatch(fetchEmployees())

      // Redirect to employee panel
      setTimeout(() => {
        navigate('/employee')
      }, 500)
    } catch (error) {
      console.error('Registration error:', error)
      setErrors({ submit: 'Failed to complete registration. Please try again.' })
      setLoading(false)
    }
  }

  return (
    <div className="registration-container">
      <div className="registration-background"></div>

      <div className="registration-content">
        <div className="registration-card">
          <div className="registration-header">
            <div className="registration-icon">📝</div>
            <h1>Complete Your Registration</h1>
            <p>Welcome to Employee Gift Portal! Please fill in your details to get started.</p>
          </div>

          <form onSubmit={handleSubmit} className="registration-form">
            {/* Account Info - Read Only */}
            <div className="form-section">
              <h3>Account Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>Username:</label>
                  <div className="info-value">{username}</div>
                </div>
                <div className="info-item">
                  <label>Email:</label>
                  <div className="info-value">{email}</div>
                </div>
              </div>
            </div>

            {/* Personal Details */}
            <div className="form-section">
              <h3>Personal Details</h3>

              <div className="form-group">
                <label htmlFor="fullName">
                  Full Name <span className="required">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`form-input ${errors.fullName ? 'error' : ''}`}
                />
                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your 10-digit phone number"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
            </div>

            {/* Professional Details */}
            <div className="form-section">
              <h3>Professional Details</h3>

              <div className="form-group">
                <label htmlFor="department">
                  Department <span className="required">*</span>
                </label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className={`form-select ${errors.department ? 'error' : ''}`}
                >
                  <option value="">-- Select Department --</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                {errors.department && <span className="error-text">{errors.department}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="designation">
                  Designation <span className="required">*</span>
                </label>
                <select
                  id="designation"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  className={`form-select ${errors.designation ? 'error' : ''}`}
                >
                  <option value="">-- Select Designation --</option>
                  {designations.map((des) => (
                    <option key={des} value={des}>
                      {des}
                    </option>
                  ))}
                </select>
                {errors.designation && <span className="error-text">{errors.designation}</span>}
              </div>
            </div>

            {/* Errors */}
            {errors.submit && <div className="form-error">{errors.submit}</div>}

            {/* Buttons */}
            <div className="form-buttons">
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Completing Registration...' : 'Complete Registration'}
              </button>
            </div>

            <div className="registration-info">
              <p>
                <strong>Note:</strong> You will be able to select your gifts immediately after
                completing your registration. You can select up to 4 gifts.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EmployeeRegistration
