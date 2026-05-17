import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  latestOrder: null,
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    placeOrder(state, action) {
      state.latestOrder = {
        id: `ORD-${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...action.payload,
      };
    },
    clearLatestOrder(state) {
      state.latestOrder = null;
    },
  },
});

export const { clearLatestOrder, placeOrder } = checkoutSlice.actions;
export default checkoutSlice.reducer;
