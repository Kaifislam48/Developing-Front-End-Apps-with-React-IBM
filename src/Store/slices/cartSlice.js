// src/store/slices/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {} // { [id]: { id, name, price, qty, thumb } }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const p = action.payload; // {id, name, price, thumb}
      if (!state.items[p.id]) {
        state.items[p.id] = { ...p, qty: 1 };
      }
    },
    increase: (state, action) => {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    decrease: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].qty -= 1;
        if (state.items[id].qty <= 0) delete state.items[id];
      }
    },
    remove: (state, action) => {
      const id = action.payload;
      if (state.items[id]) delete state.items[id];
    },
    clearCart: (state) => { state.items = {}; }
  }
});

export const { addToCart, increase, decrease, remove, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
