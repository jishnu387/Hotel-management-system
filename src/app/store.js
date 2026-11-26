import { configureStore } from '@reduxjs/toolkit';
import hotelsReducer from '../feature/hotelsSlice.js';
import usersReducer from '../feature/usersSlice.js';

export const store = configureStore({
  reducer: {
    hotels: hotelsReducer,
    users: usersReducer,
  },
});

export default store;