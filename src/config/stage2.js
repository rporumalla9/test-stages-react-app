// Stage 2 – Customer Success
const stage2Rows = [
  {
    id: "annualChurn",
    info: "What churn rate will we plan for? (The revenue we expect to lose annually)",
    transactional: "Annual Revenue Churn %",
    defaultValue: 12.5,
  },
  {
    id: "annualUpsell",
    info: "How frequently will we aim to secure an upsell or cross-sell, per customer?",
    transactional: "Annual Upsell & Cross-Sell Rate",
    defaultValue: 20,
  },
  {
    id: "csmCost",
    info: "Set to zero no CSM/CEE resources",
    transactional: "CSM/CEE Cost Per FTE",
    defaultValue: 50000,
  },
  {
    id: "customersPerCsm",
    info: "What are our client needs? High touch (1:15), mid-touch (1:25), low-touch (1:50+)",
    transactional: "Customers per CSM",
    defaultValue: 20,
  },
  {
    id: "netRevenueRetention",
    info: "=(1-Churn) x (1+ Expansion)",
    transactional: "Net Revenue Retention (NRR)",
    defaultValue: 20,
  },
  {
    id: "customerLifetime",
    info: "= 1/ Churn",
    transactional: "Customer Lifetime in years",
    defaultValue: "",
  },
  {
    id: "csmTeamSize",
    info: "=Total Customers / (Customers per CSM)",
    transactional: "CSM Team Size",
    defaultValue: "",
  },
  {
    id: "csmCostTotal",
    info: "=Required CSMs x CSM Cost/person",
    transactional: "CSM Cost",
    defaultValue: "",
  },
  {
    id: "totalCsCostPerCustomer",
    info: "=Total CS Cost / Total Customers",
    transactional: "Total CS Cost per Customer",
    defaultValue: "",
  },
  {
    id: "csmTeamToday",
    info: "Input in Stage 0",
    transactional: "CSM Team # today",
    defaultValue: "",
  },
];
export default stage2Rows;