// Stage 6 – Commercial Models
const stage6Rows = [
  {
    id: "subscriptionAcvPerDeal",
    info: "Net SAP Booking value ACV (Annual Contract Value)",
    transactional: "SAP Subscription ACV per Deal",
    defaultValue: 75000,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "resellPercent",
    info: "Enter resell % of total deals",
    transactional: "Resell %",
    defaultValue: 20,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "ccFlexPercent",
    info: "Remaining percent assumed under CCFlex model",
    transactional: "CC Flex %",
    defaultValue: 80,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "partnerResellDiscount",
    info: "Standard reseller discount (off SAP list price)",
    transactional: "Partner Resell Discount from RRP%",
    defaultValue: 30,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "exceptionalDiscount",
    info: "Exceptional/ Incremental discount to Reseller",
    transactional: "Exceptional Discount",
    defaultValue: 10,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "streetDiscount",
    info: "End-customer discount off SAP list RRP",
    transactional: "Street Discount from RRP%",
    defaultValue: 10,
    "hasOutput": true,
    "formulaKey": "streetDiscountCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "ccFlexTcvCommission",
    info: "Standard CCFlex commission Discover+Select",
    transactional: "CCFlex TCV Commission %",
    defaultValue: 10,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "ccFlexAnnualCommission",
    info: "Standard CCFlex Commission Adopt+Operate",
    transactional: "CCFlex Annual Commission %",
    defaultValue: 10,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "tcvContractYears",
    info: "Default Contract term for TCV",
    transactional: "TCV - Contract Years",
    defaultValue: 3,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "inputExpectedRebates",
    info: "",
    transactional: "Input Expected Rebates",
    defaultValue: 0,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "ccflexCommissionEconomics",
    info: "",
    transactional: "CCFlex Commission Economics",
    defaultValue: "",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "initialYearAmount",
    info: "Trigger - Deal closed and first payment received; based on TCV",
    transactional: "Initial Year Amount (YR1)",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "initialYearAmountCalculation",
    "showInput": false,
    "showOutput": true
  },
  {
    id: "inputExpectedRebates",
    info: "Trigger - Proof of Service and Customer Payment Duration: Life of customer contract",
    transactional: "Recurring Commission Amount (YR1)",
    defaultValue: 0,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "calculatedBlendedEconomics",
    info: "",
    transactional: "Calculated Blended Economics",
    defaultValue: "",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "customersPullFromYr1Nnn",
    info: "Pulls from Yr 1 NNN",
    transactional: "# Customers",
    defaultValue: 0,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "percentResellPullFromAbove",
    info: "Value pulls from Resell % input above. Should we favor resell or CCFLex?",
    transactional: "% Resell",
    defaultValue: 0,
    "hasOutput": false,
    "showInput": true,
    "showOutput": false
  },
  {
    id: "percentCcflexPullFromAbove",
    info: "",
    transactional: "% CCFlex",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "percentCcflexPullFromAboveCalculation",
    "showInput": false,
    "showOutput": true
  },
  {
    id: "resellModelEconomics",
    info: "",
    transactional: "Resell Model Economics",
    defaultValue: "",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "sapRrpListPrice",
    info: "=ACV/(1 -  Street Discount)",
    transactional: "SAP RRP List Price",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "sapRrpListPriceCalculation",
    "showInput": false,
    "showOutput": true
  },
  {
    id: "sapPartnerBuyPrice",
    info: "=SAP Purchase Price * customers* Resell %",
    transactional: "SAP Partner Buy Price",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "sapPartnerBuyPriceCalculation",
    "showInput": false,
    "showOutput": true
  },
  {
    id: "resellPriceToCustomer",
    info: "=(RRP x (1-Street Discount%))",
    transactional: "Resell Price to Customer",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "resellPriceToCustomerCalculation",
    "showInput": false,
    "showOutput": true
  },
  {
    id: "partnerMargin",
    info: "",
    transactional: "Partner Margin",
    defaultValue: "30.0%",
    "hasOutput": true,
    "formulaKey": "partnerMarginCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "totalResellRevenue5yrs",
    info: "",
    transactional: "Total Resell Revenue 5 yrs",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "totalResellRevenue5yrsCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "ccflexModelEconomics",
    info: "",
    transactional: "CCFlex Model",
    defaultValue: "",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "commissionOver5Years",
    info: "# Customers x CCFlex% x CCFlex Commission, compounded by expansion rate",
    transactional: "Commission over 5 years",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "commissionOver5YearsCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "resellMarginOver5Years",
    info: "",
    transactional: "Resell margin over 5 years",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "resellMarginOver5YearsCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "totalBlendedSubscriptionRevenue",
    info: "",
    transactional: "Total Blended Subscription Revenue",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "totalBlendedSubscriptionRevenueCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "partnerResellEconomics",
    info: "",
    transactional: "Partner Resell Economics",
    defaultValue: "",
    "hasOutput": false,
    "showInput": false,
    "showOutput": false
  },
  {
    id: "partnerRetainedMargin",
    info: "",
    transactional: "Partner Retained Margin",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "partnerRetainedMarginCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "partnerRetainedMarginPercent",
    info: "",
    transactional: "Partner Margin %",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "partnerRetainedMarginPercentCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "sapPartnerPurchasePrice",
    info: "=(RRP x (1-Partner Resell Discount%))*(1-exceptional Discount)",
    transactional: "SAP Partner Purchase Price",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "sapPartnerPurchasePriceCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "resellPriceToCustomer",
    info: "=RRP x (1-Street Discount)",
    transactional: "Resell Price to Customer",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "resellPriceToCustomerCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "sapRrpListPrice",
    info: "",
    transactional: "SAP RRP List Price",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "sapRrpListPriceCalculation",
    "showInput": true,
    "showOutput": true
  },
  {
    id: "achievementOfTargetAcv",
    info: "",
    transactional: "Achievement of Target ACV:",
    defaultValue: 0,
    "hasOutput": true,
    "formulaKey": "achievementOfTargetAcvCalculation",
    "showInput": true,
    "showOutput": true
  },
];

export default stage6Rows;