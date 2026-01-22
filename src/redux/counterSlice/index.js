import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value:0, name : 'Sayali' },
  reducers: {
    increment: (state) => {
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
    incrementBy20: (state) => {
      state.value += 20
    }
  }
})

export const { increment, decrement, incrementBy20 } = counterSlice.actions
export default counterSlice.reducer
