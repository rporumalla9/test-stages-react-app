import StageTableForm from "../components/StageTableForm/StageTableForm";
import stage6Rows from "../config/stage6";
import stageDefaults from "../config/stageDefaults";

export default function Stage6({ userId }) {
  return (
    <StageTableForm
      stageId="stage6"
      title="Stage 6: Commercial Models"
      rows={stage6Rows}
      participantDefault={stageDefaults.stage6}
      userId={userId}
    />
  );
}
