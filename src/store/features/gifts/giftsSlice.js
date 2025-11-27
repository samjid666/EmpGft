import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Fetch gifts from JSON server
export const fetchGifts = createAsyncThunk(
  'gifts/fetchGifts',
  async () => {
    const response = await fetch('http://localhost:3000/gifts')
    return await response.json()
  }
)

const giftsSlice = createSlice({
  name: 'gifts',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGifts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchGifts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchGifts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  }
})

export default giftsSlice.reducer
