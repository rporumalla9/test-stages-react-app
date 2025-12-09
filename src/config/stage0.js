const stage0Rows = [
  {
    id: "publicCloudCustomers",
    info: "Installed base, SAP Cloud customers",
    transactional: "Number of Public Cloud Customers",
    defaultValue: 10,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "nnnPerYear",
    info: "Annual number of new-to-cloud customers",
    transactional: "Number of NNN per Year",
    defaultValue: 7,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "totalACV",
    info: "Annual recurring ACV (euro ARR)",
    transactional: "SAP Cloud Total ACV (recurring)",
    defaultValue: 1500000,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "recurringACV",
    info: "Total recurring ACV (revenue) divided by the sum of customers plus NNN",
    transactional: "Average Recurring Revenue per Customer (Base)",
    defaultValue: 150000,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "lostRecurringACV",
    info: "The rate at which recurring revenue is lost annually",
    transactional: "Revenue Churn Annual Rate",
    defaultValue: "20%",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "rateOfExpansion",
    info: "The rate at which existing customer revenue grows",
    transactional: "Upsell & Cross-Sell Annual Rate",
    defaultValue: "15%",
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "customerSuccessTeamSize",
    info: "Customer Success Team Size in FTE",
    transactional: "Number of CEE/CSM (FTE)",
    defaultValue: 1,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "customersPerCEE",
    info: "Customer Success Team Size in FTE",
    transactional: "# Customers per CEE",
    defaultValue: "",
    "hasOutput": true,
    "formulaKey": "customersPerCEECalculation",
    "showInput": false,
    "showOutput": true
  },
  {
    id: "consultingTeamSize",
    info: "Combined delivery team size",
    transactional: "Number of Consultants (all levels)",
    defaultValue: 130,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "servicesToACV",
    info: "Project sizing benchmark - the amount of consulting expected per € software subscription ACV",
    transactional: "Services to ACV ratio",
    defaultValue: 5,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "salesWinRate",
    info: "The percentage of qualified, pipeline opportunities that become deals",
    transactional: "Sales NNN Win Rate %",
    defaultValue: 25,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    //14
    id: "combinedSalesTeamSize",
    info: "Combined Sales team size",
    transactional: "Number of Salespeople (FTE)",
    defaultValue: 2,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    //15
    id: "presalesTeamSize",
    info: "Presales team size",
    transactional: "Number of Presales (FTE)",
    defaultValue: 1,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    //16
    id: "numberOfBDRs",
    info: "Business Development Representatives team size",
    transactional: "Number of BDR/SDE (FTE)",
    defaultValue: 1,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "salesPerPresalesFTE",
    info: "",
    transactional: "Sales per PreSales FTE",
    defaultValue: "",
    "hasOutput": true,
    "formulaKey": "salesPerPresalesFTECalculation",
    "showInput": false,
    "showOutput": true
  },
  {
    id: "salesPerBDRFTE",
    info: "",
    transactional: "Sales per BDR FTE",
    defaultValue: "",
    "hasOutput": true,
    "formulaKey": "salesPerBDRFTECalculation",
    "showInput": false,
    "showOutput": true
  },
  {
    // 20
    id: "annualCACPerNNN",
    info: "Customer Acquisition Cost per NNN (the total cost of sales and marketing, divided by the number of NNN deals)",
    transactional: "Annual CAC €",
    defaultValue: 0,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    // 21
    id: "ltvThreeYear",
    info: "Lifetime Value - the gross profit, on average per customer over a 3-year lifetime",
    transactional: "LTV (3-year) €",
    defaultValue: 0,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "ltvToCacRatio",
    info: "",
    transactional: "LTV : CAC ratio (Guide >3 : 1)",
    defaultValue: "",
    "hasOutput": true,
    "formulaKey": "ltvToCacRatioCalculation",
    "showInput": false,
    "showOutput": true
  },
];

export default stage0Rows;