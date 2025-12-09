// Stage 3 – Delivery
const stage3Rows = [
  {
    id: "consultantCost",
    info: "What is our mix of senior to junior consultants? (Blend)",
    transactional: "Consultant Annual Blended Cost (FTE)",
    defaultValue: 100000,
  },
  {
    id: "projectDaysPerConsultant",
    info: "Impact of packaging",
    transactional: "Project Days per Consultant",
    defaultValue: 60,
  },
  {
    id: "consultantsPerProject",
    info: "",
    transactional: "Consultants per Project (FTE)",
    defaultValue: 3,
  },
  {
    id: "totalConsultantDaysPerProject",
    info: "Packaging impact?",
    transactional: "Total Consultant Days per Project",
    defaultValue: "",
  },
  {
    id: "nonWorkingDaysPerYear",
    info: "Used to calculate working days per year",
    transactional: "Non-Working Days per Year",
    defaultValue: 40,
  },
  {
    id: "servicesToAcvRatio",
    info: "What is the ratio of our average services to software contract value?",
    transactional: "Services to ACV ratio",
    defaultValue: 1.5,
  },
  {
    id: "concurrentProjectsPerConsultant",
    info: "How many parallel projects can a consultant work on?",
    transactional: "Concurrent projects per Consultant",
    defaultValue: 2,
  },
  {
    id: "targetUtilizationRate",
    info: "",
    transactional: "Target Utilization Rate",
    defaultValue: "90%",
  },
  {
    id: "otherOperationalCosts",
    info: "",
    transactional: "Other Operational Costs",
    defaultValue: 0,
  },
  {
    id: "availableWorkingDaysPerYear",
    info: "How many working days per year?",
    transactional: "Available working days",
    defaultValue: "",
  },
  {
    id: "consultantDaysNeededForNNNProjects",
    info: "How many days are needed for NNN projects ?",
    transactional: "Consultant Days for NNN Project (Total)",
    defaultValue: "",
  },
  {
    id: "peopleRequiredForNNNDeliveryTeam",
    info: "NNN Team Size then = Days Needed / Available Working Days, rounded up to assume FTE",
    transactional: "# People Required for NNN Delivery Team",
    defaultValue: "",
  },
  {
    id: "averageDaysPerCustomer",
    info: "NOT USED",
    transactional: "Average Delivery Cost per Customer (Day rate)",
    defaultValue: "",
  },
  {
    id: "deliveryTeamNNNProjects",
    info: "",
    transactional: "Delivery Team - # NNN Projects",
    defaultValue: "",
  },
  {
    id: "deliveryTeamNNNImplementationDays",
    info: "=Implementation Days x # of projects",
    transactional: "Delivery Team - Days of Work for NNN Projects",
    defaultValue: "",
  },
  {
    id: "deliveryTeamNNNUpsellDays",
    info: "Assumes same ACV to Services ratio",
    transactional: "Delivery Team - Days of Work for Upsell Projects",
    defaultValue: "",
  },
  {
    id: "deliveryTeamTotalConsultantDaysRequired",
    info: "",
    transactional: "Delivery Team - Total Consultant Days Required",
    defaultValue: "",
  },
  {
    id: "deliveryTeamCostFixed",
    info: "=Delivery Team Cost (Fixed)",
    transactional: "Delivery Team Cost",
    defaultValue: "",
  },
  {
    id: "deliveryTeamSize",
    info: "Input in Stage 0",
    transactional: "Delivery Team Size",
    defaultValue: 130,
  },
  {
    id: "servicesRevenueNNN",
    info: "",
    transactional: "Services Revenue NNN",
    defaultValue: "",
  },
  {
    id: "upsellServicesRevenue",
    info: "",
    transactional: "Upsell Services Revenue",
    defaultValue: "",
  },
  {
    id: "totalAnnualServices",
    info: "",
    transactional: "Total Annual Services",
    defaultValue: "",
  },
  {
    id: "servicesMargin",
    info: "",
    transactional: "Services Margin",
    defaultValue: "",
  },
  {
    id: "servicesMarginPercent",
    info: "=(Services Revenue - Delivery Cost) / Services Revenue",
    transactional: "Services Margin %",
    defaultValue: "",
  },
];

export default stage3Rows;