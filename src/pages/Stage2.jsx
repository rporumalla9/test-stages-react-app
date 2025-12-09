import StageTableForm from "../components/StageTableForm/StageTableForm";
import stage2Rows from "../config/stage2";
import stageDefaults from "../config/stageDefaults";

export default function Stage2({ userId }) {
  return (
    <StageTableForm
      stageId="stage2"
      title="Stage 2: Customer Success - How will we keep and grow our customers?"
      rows={stage2Rows}
      participantDefault={stageDefaults.stage2}
      userId={userId}
    />
  );
}
