import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/auth/authSlice'
import giftsReducer from './features/gifts/giftsSlice'
import employeesReducer from './features/employees/employeesSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    gifts: giftsReducer,
    employees: employeesReducer,
  },
})