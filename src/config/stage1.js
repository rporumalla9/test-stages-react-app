// Stage 1 – End Goal
const stage1Rows = [
  {
    id: "nnnYear1",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "NNN Year 1",
    defaultValue: 10,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "nnnYear2",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "NNN Year 2",
    defaultValue: 10,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "nnnYear3",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "NNN Year 3",
    defaultValue: 10,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "nnnYear4",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "NNN Year 4",
    defaultValue: 10,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "nnnYear5",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "NNN Year 5",
    defaultValue: 10,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "seasonalityQ1",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "Seasonality: Q1%",
    defaultValue: "25%",
    "showInput": true,
    "showOutput": false
  },
  {
    id: "seasonalityQ2",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "Seasonality: Q2%",
    defaultValue: "25%",
    "showInput": true,
    "showOutput": false
  },
  {
    id: "seasonalityQ3",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "Seasonality: Q3%",
    defaultValue: "25%",
    "showInput": true,
    "showOutput": false
  },
  {
    id: "seasonalityQ4",
    info: "Target Net New Names (NNN) - Customers new to SAP Cloud",
    transactional: "Seasonality: Q4%",
    defaultValue: "25%",
    "showInput": true,
    "showOutput": false
  },
  {
    id: "targetAnnualBookingsFormula",
    info: "Y1 to Y5 New Annual Bookings = (NNN x ACV) + ((Prior year - Churn) x Upsell Rate))",
    transactional: "Target Annual Contract Value (ACV) per NNN",
    defaultValue: 75000,
    "hasOutput": true,
    "formulaKey": "targetAnnualBookingsFormulaCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "targetAcvPerNnn",
    info: "Land & Expand Imapct",
    transactional: "Target ACV Target: NNN",
    defaultValue: "",
  },
  {
    id: "priorYearAcv",
    info: "Input in Stage 0",
    transactional: "Prior Yr ACV/CFWD",
    defaultValue: "",
  },
  {
    id: "priorYearNNN",
    info: "Input in Stage 0",
    transactional: "Prior Year NNN",
    defaultValue: "",
  },
  {
    id: "churnedCustomers",
    info: "Input in Stage 0",
    transactional: "Churned Customers",
    defaultValue: "",
  },
  {
    id: "totalCustomers",
    info: "Input in Stage 0",
    transactional: "Total Customers",
    defaultValue: "",
  },
  {
    id: "newNnnAcv",
    info: "NNN per year x Target ACV",
    transactional: "New NNN ACV",
    defaultValue: "",
  },
  {
    id: "recurringAcvAfterChurnUpsell",
    info: "=(Prior year ACV x (1-churn rate)) x (1+ Upsell rate)",
    transactional: "Recurring ACV (after Churn + Upsell)",
    defaultValue: "",
  },
  {
    id: "upsellAcv",
    info: "Upsell ACV",
    transactional: "Upsell ACV",
    defaultValue: "",
  },
  {
    id: "annualCumulativeAcv",
    info: "Total Contract ACV Under Management",
    transactional: "Annual Cumulative ACV",
    defaultValue: "",
  },
  {
    id: "annualServicesRevenue",
    info: "",
    transactional: "Annual Services Revenue",
    defaultValue: "",
  },
  {
    id: "subscriptionRevenueIrfsMargins",
    info: "",
    transactional: "Subscription Revenue (IRFS = Margins) - Resell: Retained Margins",
    defaultValue: "",
  },
  {
    id: "subscriptionRevenueIrfsCommissions",
    info: "",
    transactional: "Subscription Revenue (IRFS = Margins) - CCFlex: Total Commissions",
    defaultValue: "",
  },
  {
    id: "operatingCosts",
    info: "=CS cost + Delivery team + Sales Cost + marketing cost",
    transactional: "Operating Costs",
    defaultValue: "",
  },
  {
    id: "operatingProfit",
    info: "Annual Revenue - Costs",
    transactional: "Operating Profit",
    defaultValue: "",
  },
  {
    id: "existingNoCustomers",
    info: "Input in Stage 0",
    transactional: "Existing No. Customers (CFWD)",
    defaultValue: 10,
  },
  {
    id: "initialCustomers",
    info: "Input in Stage 0",
    transactional: "Customers including Existing Base - Initial Customers",
    defaultValue: "",
  },
  {
    id: "churnCustomers",
    info: "Input in Stage 0",
    transactional: "Customers including Existing Base - Churn",
    defaultValue: "",
  },
  {
    id: "nnnCustomers",
    info: "Input in Stage 0",
    transactional: "Customers including Existing Base - NNN",
    defaultValue: "",
  },
];
export default stage1Rows;