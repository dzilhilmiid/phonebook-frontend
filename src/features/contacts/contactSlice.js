import { createSlice, createAsyncThunk, } from "@reduxjs/toolkit";
import api from "../../services/api";

const initialState = {
  contacts: [],
  total: 0,
  loading: false,
  error: null,
};

const contactSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    setContacts: (state, action) => {
      state.contacts = action.payload.contacts;
      state.total = action.payload.total;
    },
  },
});

export const { setContacts } =
  contactSlice.actions;

export default contactSlice.reducer;