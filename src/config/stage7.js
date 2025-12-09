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
    defaultValue: "",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "upsellAcvScenario",
    info: "",
    transactional: "Upsell ACV",
    defaultValue: "",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "annualCumulativeAcv",
    info: "",
    transactional: "Annual Cumulative ACV",
    defaultValue: "",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "annualServicesRevenue",
    info: "",
    transactional: "Annual Services Revenue",
    defaultValue: "",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "subscriptionRevenue",
    info: "",
    transactional: "Subscription Revenue (IFRS = Margins)",
    defaultValue: "",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "resellRetainedMargins",
    info: "",
    transactional: "Resell Retained Margins",
    defaultValue: "",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "ccflexTotalCommissions",
    info: "",
    transactional: "CCFlex: Total Commissions",
    defaultValue: "",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "operatingCosts",
    info: "",
    transactional: "Operating Costs",
    defaultValue: "",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "operatingProfit",
    info: "",
    transactional: "Operating Profit",
    defaultValue: "",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "scenarioPackaging",
    info: "Scenario A",
    transactional: "Packaging",
    defaultValue: "Default",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "churnReductionA",
    info: "15-20 percentage point higher renewal rates through value roadmap/ realisation",
    transactional: "Churn reduction",
    defaultValue: "15%",
    "hasOutput": true,
    "formulaKey": "churnReductionACalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "consultingDaysReductionAInfo",
    info: "Fixed-scope packages with 8-12 week implementation cycles",
    transactional: "Consulting days reduction",
    defaultValue: "10%",
    "hasOutput": true,
    "formulaKey": "consultingDaysReductionAInfoCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "improvePresalesPerSalesA",
    info: "60-70% reduction in proposal response time/ workload",
    transactional: "Improve PreSales per Sales AE ratio",
    defaultValue: "5%",
    "hasOutput": true,
    "formulaKey": "improvePresalesPerSalesACalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "landExpandScenario",
    info: "Scenario B",
    transactional: "Land & Expand",
    defaultValue: "Default",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "increaseNnnPerSalesA",
    info: "Smaller deals, faster sales cycles",
    transactional: "Increase # NNN per Sales AE quarterly",
    defaultValue: "50%",
    "hasOutput": true,
    "formulaKey": "increaseNnnPerSalesACalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "increaseNnnPerSales",
    info: "Faster sales, more NNN",
    transactional: "Increase number of NNN",
    defaultValue: "50%",
    "hasOutput": true,
    "formulaKey": "increaseNnnPerSalesCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "smallerAverageNnnValueAcv",
    info: "Smaller deals, less initial ACV",
    transactional: "Smaller Average NNN value ACV",
    defaultValue: "30%",
    "hasOutput": true,
    "formulaKey": "smallerAverageNnnValueAcvCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "increaseUpsellRate",
    info: "Value Roadmap-driven upsell (CAC < 20% NNN)",
    transactional: "Increase Upsell rate %",
    defaultValue: "30%",
    "hasOutput": true,
    "formulaKey": "increaseUpsellRateCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "decreaseStreetDiscount",
    info: "Smaller transactions, less negotiation",
    transactional: "Decrease Street Discount %",
    defaultValue: "25%",
    "hasOutput": true,
    "formulaKey": "decreaseStreetDiscountCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "bdrFunctionScenario",
    info: "Scenario C",
    transactional: "BDR Function",
    defaultValue: "Default",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "reduceBlendedSalesFteCost",
    info: "BDRs expand sales team at lower FTE cost",
    transactional: "Reduce blended Sales FTE cost",
    defaultValue: "20%",
    "hasOutput": true,
    "formulaKey": "reduceBlendedSalesFteCostCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "increaseWinRate",
    info: "Higher quality opportunities passed to Sales",
    transactional: "Increase Win Rate % Opp. per Deal",
    defaultValue: "50%",
    "hasOutput": true,
    "formulaKey": "increaseWinRateCalculation",
    "showInput": true,
    "showOutput": true
  },
];

export default stage7Rows;