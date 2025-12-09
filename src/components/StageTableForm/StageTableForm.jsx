import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  initializeRow,
  updateParticipant,
  updateInput,
  updateOutput,
} from "../../features/formData/formDataSlice";
import { computeOutput } from "../../features/formData/formulas";

import { Card, Form, Table, Button } from "react-bootstrap";

const StageTableForm = ({ stageId, title, rows, participantDefault, userId }) => {
  const dispatch = useDispatch();
  const stageData = useSelector((state) => state.formData[stageId] || {});

  // Input only → showInput: true, showOutput: false, hasOutput: false
  // Output only → showInput: false, showOutput: true, hasOutput: true
  // Input + Output → showInput: true, showOutput: true, hasOutput: true

  /*
    So per row:
      hasOutput: true, showInput: true, showOutput: true → input + calculated output both visible
      hasOutput: true, showInput: false, showOutput: true → output only row
      hasOutput: false, showInput: true, showOutput: false → input only row
  */

  // ✅ Determine if this stage has *any* calculated outputs
  const hasAnyOutput = rows.some((r) => r.hasOutput);

  // initialize Redux rows
  useEffect(() => {
    rows.forEach((row) => {
      const rowData = stageData[row.id];
      if (!rowData) {
        dispatch(
          initializeRow({
            stageId,
            rowId: row.id,
            data: {
              participant: participantDefault,
              input: row.defaultValue ?? "",
              output: "",
              isOutputDirty: false,
            },
          })
        );
        //return null;
      }
    });
  }, [stageId, rows, stageData, dispatch, participantDefault]);

  // ✅ Recalculate outputs whenever inputs (stageData) change on load/hydrate
  useEffect(() => {
    if (!stageData) return;

    // For each row that has an output formula, compute its output
    rows
      .filter((r) => r.hasOutput && r.formulaKey)
      .forEach((formulaRow) => {
        const currentRowData = stageData[formulaRow.id] || {};
        const newOutput = computeOutput(
          formulaRow.formulaKey,
          stageData,
          formulaRow.id
        );

        const newOutputStr = String(newOutput ?? "");
        const existingOutputStr = String(currentRowData.output ?? "");

        // Only dispatch if the output is actually different
        if (newOutputStr !== existingOutputStr) {
          dispatch(
            updateOutput({
              stageId,
              rowId: formulaRow.id,
              value: newOutputStr,
            })
          );
        }
      });
  }, [rows, stageData, stageId, dispatch]);

  const handleInputChange = (row, value) => {
  // 1) Update the input in Redux
  dispatch(
    updateInput({
      stageId,
      rowId: row.id,
      value,
    })
  );

  // 2) Build a local copy of stageData with this new value applied
  const currentStageData = {
    ...stageData,
    [row.id]: {
      ...stageData[row.id],
      input: value,
    },
  };

  // 3) Recompute outputs for *every* calculated row
  rows
    .filter((r) => r.hasOutput && r.formulaKey)
    .forEach((formulaRow) => {
      const newOutput = computeOutput(
        formulaRow.formulaKey,
        currentStageData,
        formulaRow.id
      );

      dispatch(
        updateOutput({
          stageId,
          rowId: formulaRow.id,
          value: String(newOutput),
        })
      );

      // Also keep the local copy in sync so subsequent formulas
      // within this same change see already-updated outputs.
      currentStageData[formulaRow.id] = {
        ...currentStageData[formulaRow.id],
        output: newOutput,
      };
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(`Submitted ${title}:`, stageData);

    // stageData is an object: { rowId: { participant, input, output, ... }, ... }
    const payload = {
      userId,
      stageId,
      data: stageData,
    };

    try {
      const res = await fetch("http://localhost:4000/api/stages/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Failed to save stage data");
      }

      alert(stageId.toUpperCase() + " data saved to database.");
    } catch (err) {
      console.error("Save error:", err);
      alert(`Error saving: ${err.message}`);
    }
    
  };

  return (
    <Card>
      <Card.Body>
        <Card.Title style={{ fontWeight: "bold", color: "#0A6ED1" }}>{title}</Card.Title>
        <br />
        <Form onSubmit={handleSubmit}>
          <Table bordered responsive>
            <thead className="table-dark">
              <tr>
                <th>Participant Input: Plan/Description</th>
                <th>Information</th>
                <th>Transactional View</th>
                <th>Default</th>
                <th>Input</th>
                {hasAnyOutput && <th className="column-header">Output</th>}
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => {
                // ✅ Safe fallback so we never crash if data is still initializing
                const rowData = stageData[row.id] || {
                  participant: "",
                  input: "",
                  output: "",
                };
                
                // If row does not exist in Redux yet (neither from DB nor local),
                // initialize it once and skip rendering for this pass.
                if (!rowData) {
                  dispatch(
                    initializeRow({
                      stageId,
                      rowId: row.id,
                      data: {
                        participant: participantDefault,
                        input: row.defaultValue ?? "",
                        output: "",
                        isOutputDirty: false,
                      },
                    })
                  );
                  return null; // will render correctly on the next render
                }

                return (
                  <tr key={row.id}>
                    <td>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        style={{ backgroundColor: "#d4edda" }}
                        value={rowData.participant ?? ""}
                        placeholder={participantDefault}
                        autoComplete="off"
                        onChange={(e) =>
                          dispatch(
                            updateParticipant({
                              stageId,
                              rowId: row.id,
                              value: e.target.value,
                            })
                          )
                        }
                      />
                    </td>

                    <td style={{ backgroundColor: "#f2f2f2" }}>{row.info}</td>
                    <td>{row.transactional}</td>
                    <td>{row.defaultValue}</td>

                    <td>
                    {row.showInput !== false ? (
                      <Form.Control
                        type="text"
                        style={{ backgroundColor: "#93c5a9ff" }}
                        value={rowData.input ?? ""}
                        autoComplete="off"
                        onChange={(e) => handleInputChange(row, e.target.value)}
                      />
                    ) : (
                      <span></span>   // hide input for calculated rows
                    )}
                    </td>

                    {/* Output (only if this row hasOutput AND stage hasAnyOutput) */}
                    {hasAnyOutput && (
                      <td>
                        {row.showOutput !== false && row.hasOutput ? (
                        <Form.Control
                          type="text"
                          autoComplete="off"
                          style={{ backgroundColor: "yellow" }}
                          value={rowData.output ?? ""}
                          readOnly         // <-- derived, not user-editable
                        />
                        ) : (
                          <span></span>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </Table>

          <div className="d-flex justify-content-end">
            <Button type="submit">Save</Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default StageTableForm;