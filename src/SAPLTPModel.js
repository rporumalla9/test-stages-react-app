import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Nav,
  Card,
  Table,
  Form,
  Button,
} from "react-bootstrap";

// ---------- CONFIGS FOR EACH STAGE (ADD MORE ROWS AS NEEDED) ----------

// Stage 0 – Current State
const stage0Rows = [
  {
    id: "publicCloudCustomers",
    info: "Installed base, SAP Cloud customers",
    transactional: "Number of Public Cloud Customers",
    defaultValue: 10,
  },
  {
    id: "nnnPerYear",
    info: "Annual number of new-to-cloud customers",
    transactional: "Number of NNN per Year",
    defaultValue: 7,
  },
  {
    id: "totalAcv",
    info: "Annual recurring ACV (€ euro ARR)",
    transactional: "SAP Cloud Total ACV (recurring)",
    defaultValue: 1500000,
  },
  {
    id: "avgRevenuePerCustomer",
    info:
      "Total recurring ACV divided by sum of customers plus NNN",
    transactional: "Average Recurring Revenue per Customer (Base)",
    defaultValue: 150000,
  },
  {
    id: "revenueChurn",
    info: "Rate at which recurring revenue is lost annually",
    transactional: "Revenue Churn Annual Rate",
    defaultValue: 20,
  },
  {
    id: "upsellRate",
    info: "Rate at which existing customer revenue grows",
    transactional: "Upsell & Cross-Sell Annual Rate",
    defaultValue: 15,
  },
];

// Stage 1 – End Goal
const stage1Rows = [
  {
    id: "nnnYear1",
    info: "Target Net New Names (NNN) - Year 1",
    transactional: "NNN Year 1",
    defaultValue: 10,
  },
  {
    id: "nnnYear2",
    info: "Target Net New Names (NNN) - Year 2",
    transactional: "NNN Year 2",
    defaultValue: 10,
  },
  {
    id: "nnnYear3",
    info: "Target Net New Names (NNN) - Year 3",
    transactional: "NNN Year 3",
    defaultValue: 10,
  },
  {
    id: "targetAcvPerNnn",
    info: "Target Annual Contract Value (ACV) per NNN",
    transactional: "Target Annual Contract Value (ACV) per NNN",
    defaultValue: 75000,
  },
  {
    id: "priorYearAcv",
    info: "Prior Yr ACV / Carry Forward",
    transactional: "Prior Yr ACV/CFWD",
    defaultValue: 500000,
  },
  {
    id: "priorYearNnn",
    info: "Prior Year NNN",
    transactional: "Prior Year NNN",
    defaultValue: 7,
  },
];

// Stage 2 – Customer Success
const stage2Rows = [
  {
    id: "annualChurn",
    info: "What churn rate will we plan for?",
    transactional: "Annual Revenue Churn %",
    defaultValue: 12.5,
  },
  {
    id: "annualUpsell",
    info: "Annual upsell & cross-sell rate per customer",
    transactional: "Annual Upsell & Cross-Sell Rate",
    defaultValue: 20,
  },
  {
    id: "csmCost",
    info: "CSM/CEE cost per FTE",
    transactional: "CSM/CEE Cost Per FTE",
    defaultValue: 50000,
  },
  {
    id: "customersPerCsm",
    info: "Customers per CSM",
    transactional: "Customers per CSM",
    defaultValue: 20,
  },
];

// Stage 3 – Delivery
const stage3Rows = [
  {
    id: "consultantCost",
    info: "Consultant annual blended cost (FTE)",
    transactional: "Consultant Annual Blended Cost (FTE)",
    defaultValue: 100000,
  },
  {
    id: "projectDaysPerConsultant",
    info: "Project days per consultant",
    transactional: "Project Days per Consultant",
    defaultValue: 60,
  },
  {
    id: "consultantsPerProject",
    info: "Consultants per project (FTE)",
    transactional: "Consultants per Project (FTE)",
    defaultValue: 3,
  },
  {
    id: "servicesToAcvRatio",
    info: "Services to ACV ratio",
    transactional: "Services to ACV ratio",
    defaultValue: 1.5,
  },
  {
    id: "targetUtilization",
    info: "Target utilization rate",
    transactional: "Target Utilization Rate",
    defaultValue: 90,
  },
];

// Stage 4 – Sales & Pre-Sales
const stage4Rows = [
  {
    id: "winRate",
    info: "Impact of BDR – Win rate %",
    transactional: "Win Rate % Opp. per Deal",
    defaultValue: 10,
  },
  {
    id: "salesCycleDays",
    info: "Average sales cycle (days)",
    transactional: "Average Sales Cycle (Days)",
    defaultValue: 105,
  },
  {
    id: "aeCostFte",
    info: "Account Executive blended cost FTE",
    transactional: "Account Executive blended Cost FTE",
    defaultValue: 100000,
  },
  {
    id: "preSalesCostFte",
    info: "Pre-Sales cost per FTE",
    transactional: "Pre-Sales Cost per FTE",
    defaultValue: 80000,
  },
  {
    id: "aesPerPreSales",
    info: "Number of AEs per Pre-Sales FTE",
    transactional: "No. AEs per Pre-Sales FTE",
    defaultValue: 4,
  },
];

// Stage 5 – Demand Generation
const stage5Rows = [
  {
    id: "costPerLead",
    info: "Cost per Lead (MQL - Marketing Qualified)",
    transactional: "Cost per Lead (MQL - Marketing Qualified)",
    defaultValue: 1000,
  },
  {
    id: "leadsPerOpportunity",
    info: "Leads per Opportunity",
    transactional: "Leads per Opportunity",
    defaultValue: 15,
  },
  {
    id: "sapLeadShare",
    info: "Lead source cost - SAP",
    transactional: "Lead Source Cost - SAP",
    defaultValue: 25,
  },
  {
    id: "agencyLeadShare",
    info: "Lead source cost - Agency",
    transactional: "Lead Source Cost - Agency",
    defaultValue: 50,
  },
  {
    id: "marketingPersonnelCost",
    info: "Marketing personnel cost",
    transactional: "Marketing Personnel cost",
    defaultValue: 40000,
  },
  {
    id: "bdrCostPerFte",
    info: "BDR cost per FTE",
    transactional: "BDR Cost per FTE",
    defaultValue: 50000,
  },
];

// Stage 6 – Commercial Models
const stage6Rows = [
  {
    id: "subscriptionAcvPerDeal",
    info: "Net SAP booking value ACV (annual contract value)",
    transactional: "SAP Subscription ACV per Deal",
    defaultValue: 75000,
  },
  {
    id: "resellPercent",
    info: "Enter resell % of total deals",
    transactional: "Resell %",
    defaultValue: 20,
  },
  {
    id: "ccFlexPercent",
    info: "Remaining percent assumed under CCFlex model",
    transactional: "CC Flex %",
    defaultValue: 80,
  },
  {
    id: "partnerResellDiscount",
    info: "Standard reseller discount (off SAP list price)",
    transactional: "Partner Resell Discount from RRP%",
    defaultValue: 30,
  },
  {
    id: "streetDiscount",
    info: "End-customer discount off SAP list RRP",
    transactional: "Street Discount from RRP%",
    defaultValue: 10,
  },
];

// Stage 7 – Scenario Modelling
const stage7Rows = [
  {
    id: "newNnnAcv",
    info: "Baseline model – New NNN ACV",
    transactional: "New NNN ACV",
    defaultValue: 0,
  },
  {
    id: "recurringAcvAfterChurn",
    info: "Recurring ACV (after churn + upsell)",
    transactional: "Recurring ACV (after Churn + Upsell)",
    defaultValue: 0,
  },
  {
    id: "upsellAcvScenario",
    info: "Scenario A – Packaging: Upsell ACV",
    transactional: "Upsell ACV",
    defaultValue: 0,
  },
  {
    id: "churnReductionA",
    info: "Scenario A – Churn reduction",
    transactional: "Churn reduction",
    defaultValue: 15,
  },
  {
    id: "consultingDaysReductionA",
    info: "Scenario A – Consulting days reduction",
    transactional: "Consulting days reduction",
    defaultValue: 10,
  },
];

// ---------- GENERIC TABLE FORM COMPONENT ----------

function StageTableForm({ title, rows, participantDefault, initialValues = {} }) {
  // values[rowId] = { participant, input, output, isOutputDirty }
  const [values, setValues] = useState(() => {
    const v = {};
    rows.forEach((r) => {
      const init = initialValues[r.id] || {};
      const baseInput = init.input ?? r.defaultValue ?? "";

      v[r.id] = {
        participant: init.participant ?? (participantDefault || ""),
        input: baseInput,
        output: init.output ?? "",   // <<<<< OUTPUT STARTS EMPTY
        isOutputDirty: false,
      };
    });
    return v;
  });

  // INPUT change (auto-calculates Output until Output is overridden)
  const handleInputChange = (rowId, value) => {
    setValues((prev) => {
      const prevRow = prev[rowId];
      const newRow = { ...prevRow, input: value };

      // ONLY auto-calc when output has NOT been manually edited yet
      if (!prevRow.isOutputDirty) {
        newRow.output = value; 
      }

      return {
        ...prev,
        [rowId]: newRow,
      };
    });
  };

  // OUTPUT change (editable, marks as overridden)
  const handleOutputChange = (rowId, value) => {
    setValues((prev) => ({
      ...prev,
      [rowId]: {
        ...prev[rowId],
        output: value,
        isOutputDirty: true,
      },
    }));
  };

  const handleParticipantChange = (rowId, value) => {
    setValues((prev) => ({
      ...prev,
      [rowId]: {
        ...prev[rowId],
        participant: value,
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`Submitted for ${title}:`, values);
    alert(`Submitted values for ${title} (check console)`);
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title className="mb-3">{title}</Card.Title>
        <Form onSubmit={handleSubmit}>
          <Table bordered hover responsive size="sm">
            <thead className="table-dark">
              <tr>
                <th style={{ width: "20%" }}>Participant Input: Plan/ Description</th>
                <th style={{ width: "20%" }}>Information</th>
                <th style={{ width: "20%" }}>Transactional View</th>
                <th style={{ width: "13%" }}>Default</th>
                <th style={{ width: "13%" }}>Input</th>
                <th style={{ width: "14%" }}>Output</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={values[row.id].participant}
                      onChange={(e) =>
                        handleParticipantChange(row.id, e.target.value)
                      }
                    />
                  </td>

                  <td>{row.info}</td>
                  <td>{row.transactional}</td>
                  <td>
                    {typeof row.defaultValue === "number"
                      ? row.defaultValue.toLocaleString()
                      : row.defaultValue}
                  </td>

                  <td>
                    <Form.Control
                      type="text"
                      value={values[row.id].input}
                      onChange={(e) =>
                        handleInputChange(row.id, e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <Form.Control
                      type="text"
                      value={values[row.id].output}
                      onChange={(e) =>
                        handleOutputChange(row.id, e.target.value)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex justify-content-end mt-3">
            <Button type="submit" variant="primary">
              Save {title}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}


// ---------- PER-STAGE WRAPPERS (FOR CLARITY) ----------

const Stage0 = () => (
  <StageTableForm title="Stage 0: Current State (As Is)" rows={stage0Rows} />
);
const Stage1 = () => (
  <StageTableForm title="Stage 1: Define the End Goal" rows={stage1Rows} />
);
const Stage2 = () => (
  <StageTableForm title="Stage 2: Customer Success" rows={stage2Rows} />
);
const Stage3 = () => (
  <StageTableForm title="Stage 3: Delivery" rows={stage3Rows} />
);
const Stage4 = () => (
  <StageTableForm title="Stage 4: Sales & Pre-Sales" rows={stage4Rows} />
);
const Stage5 = () => (
  <StageTableForm title="Stage 5: Demand Generation" rows={stage5Rows} />
);
const Stage6 = () => (
  <StageTableForm title="Stage 6: Commercial Models" rows={stage6Rows} />
);
const Stage7 = () => (
  <StageTableForm title="Stage 7: Scenario Modelling" rows={stage7Rows} />
);

// ---------- MAIN APP WITH SIDEBAR NAV ----------

function SAPLTVModel() {
  const [activeStage, setActiveStage] = useState("stage0");

  const renderStage = () => {
    switch (activeStage) {
      case "stage0":
        return <Stage0 />;
      case "stage1":
        return <Stage1 />;
      case "stage2":
        return <Stage2 />;
      case "stage3":
        return <Stage3 />;
      case "stage4":
        return <Stage4 />;
      case "stage5":
        return <Stage5 />;
      case "stage6":
        return <Stage6 />;
      case "stage7":
        return <Stage7 />;
      default:
        return <Stage0 />;
    }
  };

  return (
    <Container fluid className="vh-100">
      <Row className="h-100">
        {/* Sidebar */}
        <Col
          xs={12}
          md={3}
          lg={2}
          className="bg-dark text-white d-flex flex-column p-0"
        >
          <div className="p-3 border-bottom border-secondary">
            <h5 className="m-0">SAP Scenario Planner</h5>
          </div>
          <Nav className="flex-column mt-3" variant="pills">
            <Nav.Item>
              <Nav.Link
                className="text-white"
                active={activeStage === "stage0"}
                onClick={() => setActiveStage("stage0")}
              >
                Stage 0 – Current State
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                className="text-white"
                active={activeStage === "stage1"}
                onClick={() => setActiveStage("stage1")}
              >
                Stage 1 – End Goal
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                className="text-white"
                active={activeStage === "stage2"}
                onClick={() => setActiveStage("stage2")}
              >
                Stage 2 – Customer Success
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                className="text-white"
                active={activeStage === "stage3"}
                onClick={() => setActiveStage("stage3")}
              >
                Stage 3 – Delivery
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                className="text-white"
                active={activeStage === "stage4"}
                onClick={() => setActiveStage("stage4")}
              >
                Stage 4 – Sales & Pre-Sales
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                className="text-white"
                active={activeStage === "stage5"}
                onClick={() => setActiveStage("stage5")}
              >
                Stage 5 – Demand Generation
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                className="text-white"
                active={activeStage === "stage6"}
                onClick={() => setActiveStage("stage6")}
              >
                Stage 6 – Commercial Models
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                className="text-white"
                active={activeStage === "stage7"}
                onClick={() => setActiveStage("stage7")}
              >
                Stage 7 – Scenario Modelling
              </Nav.Link>
            </Nav.Item>
          </Nav>
          <div className="mt-auto p-3 border-top border-secondary small text-muted">
            v1 – React-Bootstrap Prototype
          </div>
        </Col>

        {/* Main content */}
        <Col xs={12} md={9} lg={10} className="bg-light">
          <div className="p-4">{renderStage()}</div>
        </Col>
      </Row>
    </Container>
  );
}

export default SAPLTVModel;
