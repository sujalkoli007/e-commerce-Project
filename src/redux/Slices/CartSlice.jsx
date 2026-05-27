import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "cart",

  initialState: {
    cart: [],
    isCartOpen: false,
  },

  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const existingItem = state.cart.find(
        (i) => i.id === item.id
      );

      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.cart.push({ ...item, qty: 1 });
      }
    },

    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(
        (item) => item.id !== action.payload.id
      );
    },

    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },
  },
});

export const { addToCart, removeFromCart, toggleCart } = CartSlice.actions;
export default CartSlice.reducer;