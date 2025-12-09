import StageTableForm from "../components/StageTableForm/StageTableForm";
import stage7Rows from "../config/stage7";
import stageDefaults from "../config/stageDefaults";

export default function Stage7({ userId }) {
  return (
    <StageTableForm
      stageId="stage7"
      title="Stage 7: Scenario Modelling"
      rows={stage7Rows}
      participantDefault={stageDefaults.stage7}
      userId={userId}
    />
  );
}
