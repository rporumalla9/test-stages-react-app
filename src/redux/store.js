import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";

// ----------------------------
// Load state from localStorage
// ----------------------------
function loadState() {
  try {
    const saved = localStorage.getItem("sapFormData");
    if (!saved) return undefined;
    return JSON.parse(saved);
  } catch (err) {
    console.error("Failed to load state", err);
    return undefined;
  }
}

// ----------------------------
// Save state to localStorage
// ----------------------------
function saveState(state) {
  try {
    localStorage.setItem("sapFormData", JSON.stringify(state));
  } catch (err) {
    console.error("Failed to save state", err);
  }
}

const preloadedState = loadState();

export const store = configureStore({
  reducer: rootReducer,
  preloadedState,
});

// ----------------------------
// Persist whenever state updates
// ----------------------------
store.subscribe(() => {
  const state = store.getState();
  saveState(state);
});

export default store;
