import StageTableForm from "../components/StageTableForm/StageTableForm";
import stage3Rows from "../config/stage3";
import stageDefaults from "../config/stageDefaults";

export default function Stage3({ userId }) {
  return (
    <StageTableForm
      stageId="stage3"
      title="Stage 3: Delivery - How will we drive adoption and deliver value?"
      rows={stage3Rows}
      participantDefault={stageDefaults.stage3}
      userId={userId}
    />
  );
}
