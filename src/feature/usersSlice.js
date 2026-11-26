import { createSlice, nanoid } from '@reduxjs/toolkit';

const STORAGE_KEY = 'stayscape_users_db_v1';

const loadInitialUsersState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        users: [],
        currentUser: null,
      };
    }
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      currentUser: parsed.currentUser ?? null,
    };
  } catch {
    return {
      users: [],
      currentUser: null,
    };
  }
};

const saveUsersState = (state) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        users: state.users,
        currentUser: state.currentUser,
      })
    );
  } catch {
    // Ignore storage quota errors
  }
};

const initialState = loadInitialUsersState();

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    registerUser: {
      reducer: (state, action) => {
        const newUser = action.payload;
        const exists = state.users.some(
          (u) => u.email.toLowerCase() === newUser.email.toLowerCase()
        );
        if (exists) return;

        state.users.push(newUser);
        state.currentUser = {
          id: newUser.id,
          fullName: newUser.fullName,
          email: newUser.email,
          phone: newUser.phone,
          role: newUser.role,
          preferredVibe: newUser.preferredVibe,
        };
        saveUsersState(state);
      },
      prepare: ({
        fullName,
        email,
        phone = '',
        role = 'guest',
        preferredVibe = 'all',
      }) => ({
        payload: {
          id: `usr_${nanoid(8)}`,
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          role,
          preferredVibe,
          favorites: [],
          createdAt: new Date().toISOString(),
        },
      }),
    },

    loginUser: (state, action) => {
      const emailInput = String(action.payload?.email ?? '')
        .trim()
        .toLowerCase();
      const found = state.users.find(
        (u) => u.email.toLowerCase() === emailInput
      );
      if (found) {
        state.currentUser = {
          id: found.id,
          fullName: found.fullName,
          email: found.email,
          phone: found.phone,
          role: found.role,
          preferredVibe: found.preferredVibe,
        };
        saveUsersState(state);
      }
    },

    logoutUser: (state) => {
      state.currentUser = null;
      saveUsersState(state);
    },

    updateUserProfile: (state, action) => {
      if (!state.currentUser) return;
      const updates = action.payload ?? {};

      state.currentUser = {
        ...state.currentUser,
        ...updates,
      };

      state.users = state.users.map((user) =>
        user.id === state.currentUser.id
          ? { ...user, ...updates }
          : user
      );
      saveUsersState(state);
    },

    syncUserFavorites: (state, action) => {
      if (!state.currentUser) return;
      const favoriteIds = Array.isArray(action.payload) ? action.payload : [];

      state.users = state.users.map((user) =>
        user.id === state.currentUser.id
          ? { ...user, favorites: favoriteIds }
          : user
      );
      saveUsersState(state);
    },
  },
});

export const {
  registerUser,
  loginUser,
  logoutUser,
  updateUserProfile,
  syncUserFavorites,
} = usersSlice.actions;

export default usersSlice.reducer;