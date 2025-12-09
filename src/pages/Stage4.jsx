import StageTableForm from "../components/StageTableForm/StageTableForm";
import stage4Rows from "../config/stage4";
import stageDefaults from "../config/stageDefaults";

export default function Stage4({ userId }) {
  return (
    <StageTableForm
      stageId="stage4"
      title="Stage 4: Sales & Pre-Sales"
      rows={stage4Rows}
      participantDefault={stageDefaults.stage4}
      userId={userId}
    />
  );
}
