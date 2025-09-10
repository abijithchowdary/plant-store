import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalItems: 0,
    totalCost: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const plant = action.payload;
      const existing = state.items.find((i) => i.id === plant.id);
      if (!existing) {
        state.items.push({ ...plant, quantity: 1 });
      }
      state.totalItems += 1;
      state.totalCost += plant.price;
    },
    increase: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        item.quantity++;
        state.totalItems++;
        state.totalCost += item.price;
      }
    },
    decrease: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 0) {
        item.quantity--;
        state.totalItems--;
        state.totalCost -= item.price;
        if (item.quantity === 0) {
          state.items = state.items.filter((i) => i.id !== action.payload);
        }
      }
    },
    deleteItem: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        state.totalItems -= item.quantity;
        state.totalCost -= item.price * item.quantity;
        state.items = state.items.filter((i) => i.id !== action.payload);
      }
    },
  },
});

export const { addToCart, increase, decrease, deleteItem } = cartSlice.actions;
export default cartSlice.reducer;
