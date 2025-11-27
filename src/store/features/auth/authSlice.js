import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isLoggedIn: false,
    userRole: null, // 'employee' or 'admin'
    currentUser: null,
    error: null,
    showRegistration: false, // Show registration form for new employees
    newEmployeeData: null, // Store new employee data
  },
  reducers: {
    loginEmployee: (state, action) => {
      state.isLoggedIn = true
      state.userRole = 'employee'
      state.currentUser = action.payload
      state.error = null
      state.showRegistration = false
    },
    loginAdmin: (state, action) => {
      state.isLoggedIn = true
      state.userRole = 'admin'
      state.currentUser = action.payload
      state.error = null
      state.showRegistration = false
    },
    showRegistrationForm: (state, action) => {
      state.showRegistration = true
      state.newEmployeeData = action.payload
    },
    completeRegistration: (state, action) => {
      state.isLoggedIn = true
      state.userRole = 'employee'
      state.currentUser = action.payload
      state.showRegistration = false
      state.newEmployeeData = null
      state.error = null
    },
    logout: (state) => {
      state.isLoggedIn = false
      state.userRole = null
      state.currentUser = null
      state.error = null
      state.showRegistration = false
      state.newEmployeeData = null
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
})

export const { 
  loginEmployee, 
  loginAdmin, 
  logout, 
  setError, 
  clearError, 
  showRegistrationForm, 
  completeRegistration 
} = authSlice.actions
export default authSlice.reducer
