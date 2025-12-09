export const selectStageRows = (stageId) => (state) =>
  state.formData[stageId] || {};

export const selectRow = (stageId, rowId) => (state) =>
  (state.formData[stageId] || {})[rowId];
