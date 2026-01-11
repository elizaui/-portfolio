import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentSection: 'home',
}

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setCurrentSection: (state, action) => {
      state.currentSection = action.payload
    },
  },
})

export const { setCurrentSection } = portfolioSlice.actions
export default portfolioSlice.reducer
