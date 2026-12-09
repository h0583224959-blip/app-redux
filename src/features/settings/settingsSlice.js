import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  language: 'he',
  theme: 'light',
  fontSize: 16,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage(state, action) {
      state.language = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setFontSize(state, action) {
      state.fontSize = Math.min(30, Math.max(10, Number(action.payload)));
    },
    resetSettings() {
      return initialState;
    },
  },
});

export const { setLanguage, toggleTheme, setFontSize, resetSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
