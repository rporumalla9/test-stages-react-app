import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  stage0: {},
  stage1: {},
  stage2: {},
  stage3: {},
  stage4: {},
  stage5: {},
  stage6: {},
  stage7: {},
};


const formDataSlice = createSlice({
  name: "formData",
  initialState,
  reducers: {
    initializeRow(state, action) {
      const { stageId, rowId, data } = action.payload;
      if (!state[stageId]) state[stageId] = {};
      if (!state[stageId][rowId]) {
        state[stageId][rowId] = data;
      }
    },

    updateParticipant(state, action) {
      const { stageId, rowId, value } = action.payload;
      state[stageId][rowId].participant = value;
    },

    updateInput(state, action) {
      const { stageId, rowId, value } = action.payload;
      const row = state[stageId][rowId];
      row.input = value;
      if (!row.isOutputDirty) {
        row.output = value;
      }
    },

    updateOutput(state, action) {
      const { stageId, rowId, value } = action.payload;
      const row = state[stageId][rowId];
      row.output = value;
      row.isOutputDirty = true;
    },

    // 🔥 NEW: hydrate entire stage from server (overwrites)
    hydrateStage(state, action) {
      const { stageId, rows } = action.payload;
      state[stageId] = rows;  // overwrite stage completely with server data
    },

    // 🔥 Optional: hydrate all stages at once
    hydrateAll(state, action) {
      const serverData = action.payload; // { stage0: {...}, stage1: {...}, ... }
      // overwrite each stage
      Object.entries(serverData).forEach(([stageId, rows]) => {
        state[stageId] = rows; // mutate draft — OK!
      });
    },
  },
});

export const {
  initializeRow,
  updateParticipant,
  updateInput,
  updateOutput,
  hydrateStage,
  hydrateAll,
} = formDataSlice.actions;

export default formDataSlice.reducer;