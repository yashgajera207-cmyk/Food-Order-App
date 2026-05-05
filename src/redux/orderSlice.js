import { createSlice } from "@reduxjs/toolkit";

// 🔥 Load from localStorage
const loadOrders = () => {
  try {
    const data = localStorage.getItem("orders");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};


const saveOrders = (orders) => {
  localStorage.setItem("orders", JSON.stringify(orders));
};

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    list: loadOrders(),
  },
  reducers: {
    addOrder: (state, action) => {
      state.list.push(action.payload);
      saveOrders(state.list);
    },
  },
});


export const { addOrder } = orderSlice.actions; // 🔥 THIS WAS MISSING
export default orderSlice.reducer; // 🔥 ALSO REQUIRED
