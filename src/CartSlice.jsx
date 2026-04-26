import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const { name, image, cost } = action.payload
      const existing = state.items.find((item) => item.name === name)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ name, image, cost, quantity: 1 })
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload)
    },
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload
      const target = state.items.find((item) => item.name === name)
      if (target) {
        if (quantity <= 0) {
          state.items = state.items.filter((item) => item.name !== name)
        } else {
          target.quantity = quantity
        }
      }
    },
  },
})

export const { addItem, removeItem, updateQuantity } = cartSlice.actions
export default cartSlice.reducer
