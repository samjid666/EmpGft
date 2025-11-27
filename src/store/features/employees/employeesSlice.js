import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Fetch employees from JSON server
export const fetchEmployees = createAsyncThunk(
  'employees/fetchEmployees',
  async () => {
    const response = await fetch('http://localhost:3000/employees')
    return await response.json()
  }
)

// Update employee's selected gifts
export const updateEmployeeGifts = createAsyncThunk(
  'employees/updateEmployeeGifts',
  async ({ employeeId, selectedGifts }) => {
    const response = await fetch(`http://localhost:3000/employees/${employeeId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ selectedGifts })
    })
    return await response.json()
  }
)

const employeesSlice = createSlice({
  name: 'employees',
  initialState: {
    items: [],
    currentEmployee: null,
    loading: false,
    error: null
  },
  reducers: {
    setCurrentEmployee: (state, action) => {
      state.currentEmployee = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(updateEmployeeGifts.fulfilled, (state, action) => {
        const index = state.items.findIndex(emp => emp.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
        if (state.currentEmployee?.id === action.payload.id) {
          state.currentEmployee = action.payload
        }
      })
  }
})

export const { setCurrentEmployee } = employeesSlice.actions
export default employeesSlice.reducer
