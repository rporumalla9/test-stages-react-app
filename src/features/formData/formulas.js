// stageData is the whole stage object: { rowId: {input, output, ...}, ... }

export function computeOutput(formulaKey, stageData, rowId) {
  const row = stageData[rowId];

  switch (formulaKey) {
    case "customersPerCEECalculation": {
      // Example:
      // =IF(Input9 = 0, 0, Input3 / Input9) === if (customerSuccessTeamSize == 0) return 0; else return publicCloudCustomers / customerSuccessTeamSize
      const customerSuccessTeamSize = Number(stageData.customerSuccessTeamSize?.input || 0);
      const publicCloudCustomers = Number(stageData.publicCloudCustomers?.input || 0);
      if (customerSuccessTeamSize === 0) 
        return 0; 
      else
        console.log("publicCloudCustomers: " + publicCloudCustomers) 
        console.log("customerSuccessTeamSize: " + customerSuccessTeamSize) 
        console.log("publicCloudCustomers / customerSuccessTeamSize: " + (publicCloudCustomers / customerSuccessTeamSize)) 
        return publicCloudCustomers / customerSuccessTeamSize
    }
    case "salesPerPresalesFTECalculation": {
      // Example:
      // =IF(Input15 = 0, 0, Input14 / Input15) === if (presalesTeamSize == 0) return 0; else return combinedSalesTeamSize / presalesTeamSize
      const presalesTeamSize = Number(stageData.presalesTeamSize?.input || 0);
      const combinedSalesTeamSize = Number(stageData.combinedSalesTeamSize?.input || 0);
      if (presalesTeamSize === 0) 
        return 0; 
      else
        console.log("presalesTeamSize: " + presalesTeamSize) 
        console.log("combinedSalesTeamSize: " + combinedSalesTeamSize) 
        console.log("combinedSalesTeamSize / presalesTeamSize: " + (combinedSalesTeamSize / presalesTeamSize)) 
        return combinedSalesTeamSize / presalesTeamSize
    }

    case "salesPerBDRFTECalculation": {
      // Example:
      // =IF(Input16 = 0, 0, Input14 / Input16) === if (numberOfBDRs == 0) return 0; else return combinedSalesTeamSize / numberOfBDRs
      const numberOfBDRs = Number(stageData.numberOfBDRs?.input || 0);
      const combinedSalesTeamSize = Number(stageData.combinedSalesTeamSize?.input || 0);
      if (numberOfBDRs === 0) 
        return 0; 
      else
        console.log("numberOfBDRs: " + numberOfBDRs) 
        console.log("combinedSalesTeamSize: " + combinedSalesTeamSize) 
        console.log("combinedSalesTeamSize / numberOfBDRs: " + (combinedSalesTeamSize / numberOfBDRs)) 
        return combinedSalesTeamSize / numberOfBDRs
    }

    case "ltvToCacRatioCalculation": {
      // Example:
      // =IF(Input20 = 0, 0, Input21 / Input20) === if (annualCACPerNNN == 0) return 0; else return ltvThreeYear / annualCACPerNNN
      const annualCACPerNNN = Number(stageData.annualCACPerNNN?.input || 0);
      const ltvThreeYear = Number(stageData.ltvThreeYear?.input || 0);
      if (annualCACPerNNN === 0) 
        return 0; 
      else
        console.log("annualCACPerNNN: " + annualCACPerNNN) 
        console.log("ltvThreeYear: " + ltvThreeYear) 
        console.log("ltvThreeYear / annualCACPerNNN: " + (ltvThreeYear / annualCACPerNNN)) 
        return ltvThreeYear / annualCACPerNNN
    }

    case "targetAnnualBookingsFormulaCalculation": {
      // Example:
      // =Input@row * (1 - Input204) === 
      const annualCACPerNNN = Number(stageData.annualCACPerNNN?.input || 0);
      const ltvThreeYear = Number(stageData.ltvThreeYear?.input || 0);
      if (annualCACPerNNN === 0) 
        return 0; 
      else
        console.log("annualCACPerNNN: " + annualCACPerNNN) 
        console.log("ltvThreeYear: " + ltvThreeYear) 
        console.log("ltvThreeYear / annualCACPerNNN: " + (ltvThreeYear / annualCACPerNNN)) 
        return ltvThreeYear / annualCACPerNNN
    }

    // Stage 7 formulas can be added here
    case "churnReductionACalculation": {
      // Example:
      // =(1 - Input@row) * Input62 === 
      const annualCACPerNNN = Number(stageData.annualCACPerNNN?.input || 0);
      const ltvThreeYear = Number(stageData.ltvThreeYear?.input || 0);
      if (annualCACPerNNN === 0) 
        return 0; 
      else
        console.log("annualCACPerNNN: " + annualCACPerNNN) 
        console.log("ltvThreeYear: " + ltvThreeYear) 
        console.log("ltvThreeYear / annualCACPerNNN: " + (ltvThreeYear / annualCACPerNNN)) 
        return ltvThreeYear / annualCACPerNNN
    }
    default:
      return row?.output ?? "";
  }
}
