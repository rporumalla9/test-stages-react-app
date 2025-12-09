import StageTableForm from "../components/StageTableForm/StageTableForm";
import stage5Rows from "../config/stage5";
import stageDefaults from "../config/stageDefaults";

export default function Stage5({ userId }) {
  return (
    <StageTableForm
      stageId="stage5"
      title="Stage 5: Demand Generation"
      rows={stage5Rows}
      participantDefault={stageDefaults.stage5}
      userId={userId}
    />
  );
}
