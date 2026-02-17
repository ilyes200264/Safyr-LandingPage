"use client";

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  mobileMenuOpen: boolean;
  contactFormSubmitted: boolean;
  activeSection: string;
}

const initialState: UiState = {
  mobileMenuOpen: false,
  contactFormSubmitted: false,
  activeSection: "hero",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    },
    setContactFormSubmitted(state, action: PayloadAction<boolean>) {
      state.contactFormSubmitted = action.payload;
    },
    setActiveSection(state, action: PayloadAction<string>) {
      state.activeSection = action.payload;
    },
  },
});

export const {
  toggleMobileMenu,
  closeMobileMenu,
  setContactFormSubmitted,
  setActiveSection,
} = uiSlice.actions;

export default uiSlice.reducer;
