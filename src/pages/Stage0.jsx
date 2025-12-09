import StageTableForm from "../components/StageTableForm/StageTableForm";
import stage0Rows from "../config/stage0";
import stageDefaults from "../config/stageDefaults";

export default function Stage0({ userId }) {
  return (
    <StageTableForm
      stageId="stage0"
      title="Stage 0 – Current State (As Is) - What are the current, annual business metrics?"
      rows={stage0Rows}
      participantDefault={stageDefaults.stage0}
      userId={userId}
    />
  );
}
