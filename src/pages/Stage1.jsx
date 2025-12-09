import StageTableForm from "../components/StageTableForm/StageTableForm";
import stage1Rows from "../config/stage1";
import stageDefaults from "../config/stageDefaults";

export default function Stage1({ userId }) {
  return (
    <StageTableForm
      stageId="stage1"
      title="Stage 1: Define the End Goal - New Customer Growth"
      rows={stage1Rows}
      participantDefault={stageDefaults.stage1}
      userId={userId}
    />
  );
}
