// src/app/rootReducer.js
import { combineReducers } from "@reduxjs/toolkit";
import formDataReducer from "../features/formData/formDataSlice";

const appReducer = combineReducers({
  formData: formDataReducer,
});

const rootReducer = (state, action) => {
  if (action.type === "app/resetAll") {
    // This will drop all Redux state and re-init from scratch
    state = undefined;
  }

  return appReducer(state, action);
};

export default rootReducer;