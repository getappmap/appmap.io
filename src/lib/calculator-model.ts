/**
 * AppMap savings scenario model, adapted from the supplied calculator.
 * Pure arithmetic only: no networking, storage, analytics, or commercial pricing rules.
 * Currency is USD. Values describe a scenario, not a measured detection rate or cash forecast.
 */
export interface CalculatorInputs {
  developers: number;
  changesPerDeveloperYear: number;
  services: number;
  engineerHourlyCost: number;
  annualProductionDefects: number;
  catchPercent: number;
  productionFixHours: number;
  reviewFixHours: number;
  modelCostPerChange: number;
  modelSetupCostPerService: number;
  setupHoursPerService: number;
  reviewMinutesPerChange: number;
  upkeepHoursPerWeek: number;
  // null = not entered, modeled as zero and prominently disclosed as missing.
  // An explicit 0 means the visitor has confirmed there is no incremental cost.
  agreedAnnualFee: number | null;
  annualCiCost: number | null;
  annualStorageCost: number | null;
  annualOtherCost: number | null;
  includeOutageValue: boolean;
  outageSharePercent: number;
  outageCostPerHour: number;
  outageHours: number;
}

export const DEFAULT_INPUTS: CalculatorInputs = {
  developers: 50,
  changesPerDeveloperYear: 50,
  services: 10,
  engineerHourlyCost: 90,
  annualProductionDefects: 250,
  catchPercent: 25,
  productionFixHours: 10,
  reviewFixHours: 1.5,
  modelCostPerChange: 0.45,
  modelSetupCostPerService: 3.1,
  setupHoursPerService: 8,
  reviewMinutesPerChange: 3,
  upkeepHoursPerWeek: 1,
  agreedAnnualFee: null,
  annualCiCost: null,
  annualStorageCost: null,
  annualOtherCost: null,
  includeOutageValue: false,
  outageSharePercent: 1,
  outageCostPerHour: 0,
  outageHours: 1,
};

export const ASSUMPTION_NOTES = {
  annualProductionDefects:
    "250 is an illustrative annual count. Use actual historical production-defect counts when available; it is independent of merged-change volume.",
  catchPercent:
    "25% is an unmeasured scenario assumption. The three-project cost study did not evaluate any bug-bearing changes, so it did not measure a catch rate.",
  modelCosts:
    "Modeled session-token costs from one evaluated change in each of three open-source projects, using the study's December 2026 price snapshot. These are estimates, not billed session totals.",
  labor:
    "Setup (8 hours/service), review reading (3 minutes/change), upkeep (1 hour/week for the team), and remediation effort are editable assumptions.",
  unknownCosts:
    "Unentered subscription, CI, storage, and other costs are treated as $0 for the calculation. The result is incomplete until those costs are entered or explicitly confirmed as zero.",
  outage:
    "Optional expected business value, not a probability of avoiding an outage. Use incremental business loss excluding engineering labor already counted above.",
};

const optionalCostKeys = [
  "agreedAnnualFee",
  "annualCiCost",
  "annualStorageCost",
  "annualOtherCost",
] as const;

function finiteNonnegative(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0)
    throw new RangeError(`${name} must be a finite nonnegative number`);
}

export function calculateSavings(input: CalculatorInputs) {
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === "number") finiteNonnegative(value, key);
    else if (
      key !== "includeOutageValue" &&
      !optionalCostKeys.includes(key as (typeof optionalCostKeys)[number])
    ) {
      throw new TypeError(`${key} must be a number`);
    }
  }
  // Check every required field, so incomplete objects also fail explicitly at runtime.
  for (const key of Object.keys(DEFAULT_INPUTS) as (keyof CalculatorInputs)[]) {
    if (key === "includeOutageValue") {
      if (typeof input[key] !== "boolean")
        throw new TypeError("includeOutageValue must be boolean");
    } else if (optionalCostKeys.includes(key as (typeof optionalCostKeys)[number])) {
      if (input[key] !== null) finiteNonnegative(input[key] as number, key);
    } else {
      finiteNonnegative(input[key] as number, key);
    }
  }
  if (!Number.isInteger(input.developers) || input.developers < 1)
    throw new RangeError("developers must be a positive integer");
  if (!Number.isInteger(input.services) || input.services < 1)
    throw new RangeError("services must be a positive integer");
  if (input.catchPercent > 100 || input.outageSharePercent > 100)
    throw new RangeError("Percentages must be between 0 and 100");

  const annualChanges = input.developers * input.changesPerDeveloperYear;
  // No reviewed changes means no modeled early catches.
  const expectedCaughtDefects =
    annualChanges === 0 ? 0 : (input.annualProductionDefects * input.catchPercent) / 100;
  const expectedRemainingProductionDefects = input.annualProductionDefects - expectedCaughtDefects;

  const baselineRemediationHours = input.annualProductionDefects * input.productionFixHours;
  const remainingProductionRemediationHours =
    expectedRemainingProductionDefects * input.productionFixHours;
  const earlyRemediationHours = expectedCaughtDefects * input.reviewFixHours;
  // Keep the sign: early remediation may take longer, producing a negative benefit.
  const remediationHoursSaved =
    baselineRemediationHours - remainingProductionRemediationHours - earlyRemediationHours;
  const grossEngineeringValue = remediationHoursSaved * input.engineerHourlyCost;

  const annualReviewHours = (annualChanges * input.reviewMinutesPerChange) / 60;
  const annualUpkeepHours = input.upkeepHoursPerWeek * 52;
  const annualModelCost = annualChanges * input.modelCostPerChange;
  const annualReviewLaborCost = annualReviewHours * input.engineerHourlyCost;
  const annualUpkeepLaborCost = annualUpkeepHours * input.engineerHourlyCost;
  const enteredAdditionalAnnualCosts = optionalCostKeys.reduce(
    (total, key) => total + (input[key] ?? 0),
    0,
  );
  const missingCostInputs = optionalCostKeys.filter((key) => input[key] === null);
  const annualRecurringCost =
    annualModelCost + annualReviewLaborCost + annualUpkeepLaborCost + enteredAdditionalAnnualCosts;

  const setupHours = input.services * input.setupHoursPerService;
  const setupModelCost = input.services * input.modelSetupCostPerService;
  const setupLaborCost = setupHours * input.engineerHourlyCost;
  const setupCost = setupModelCost + setupLaborCost;
  const annualNetEngineeringValue = grossEngineeringValue - annualRecurringCost;
  const firstYearNetEngineeringValue = annualNetEngineeringValue - setupCost;
  const annualNetEngineeringHours = remediationHoursSaved - annualReviewHours - annualUpkeepHours;
  const firstYearNetEngineeringHours = annualNetEngineeringHours - setupHours;

  const expectedBaselineOutages = input.includeOutageValue
    ? (input.annualProductionDefects * input.outageSharePercent) / 100
    : 0;
  const expectedAvoidedOutages = input.includeOutageValue
    ? (expectedCaughtDefects * input.outageSharePercent) / 100
    : 0;
  const valuePerOutage = input.outageCostPerHour * input.outageHours;
  const expectedBaselineOutageValue = expectedBaselineOutages * valuePerOutage;
  const expectedAvoidedOutageValue = expectedAvoidedOutages * valuePerOutage;
  const annualTotalModeledValue = annualNetEngineeringValue + expectedAvoidedOutageValue;
  const firstYearTotalModeledValue = firstYearNetEngineeringValue + expectedAvoidedOutageValue;

  const engineeringValuePerCaughtDefect =
    (input.productionFixHours - input.reviewFixHours) * input.engineerHourlyCost;
  function threshold(cost: number) {
    if (engineeringValuePerCaughtDefect <= 0)
      return {
        status: "no-positive-per-defect-benefit" as const,
        expectedDefectsNeeded: null,
        wholeDefectsNeeded: null,
        catchPercentNeeded: null,
      };
    const expectedDefectsNeeded = cost / engineeringValuePerCaughtDefect;
    const catchPercentNeeded =
      input.annualProductionDefects > 0
        ? (expectedDefectsNeeded / input.annualProductionDefects) * 100
        : null;
    const status =
      annualChanges === 0
        ? ("no-reviews" as const)
        : input.annualProductionDefects === 0
          ? ("no-production-defects" as const)
          : (catchPercentNeeded ?? Infinity) > 100
            ? ("not-achievable-at-100-percent" as const)
            : ("within-scenario-range" as const);
    return {
      status,
      expectedDefectsNeeded,
      wholeDefectsNeeded: Math.ceil(expectedDefectsNeeded),
      catchPercentNeeded,
    };
  }

  const numericOutputs = [
    annualChanges,
    expectedCaughtDefects,
    annualRecurringCost,
    setupCost,
    annualTotalModeledValue,
    firstYearTotalModeledValue,
  ];
  if (!numericOutputs.every(Number.isFinite))
    throw new RangeError("Inputs are too large to produce a finite result");

  return {
    annualChanges,
    expectedCaughtDefects,
    expectedRemainingProductionDefects,
    baselineRemediationHours,
    remainingProductionRemediationHours,
    earlyRemediationHours,
    remediationHoursSaved,
    grossEngineeringValue,
    annualModelCost,
    annualReviewHours,
    annualReviewLaborCost,
    annualUpkeepHours,
    annualUpkeepLaborCost,
    enteredAdditionalAnnualCosts,
    missingCostInputs,
    hasUnenteredCosts: missingCostInputs.length > 0,
    annualRecurringCost,
    setupHours,
    setupModelCost,
    setupLaborCost,
    setupCost,
    annualNetEngineeringHours,
    firstYearNetEngineeringHours,
    annualNetEngineeringValue,
    firstYearNetEngineeringValue,
    expectedBaselineOutages,
    expectedAvoidedOutages,
    expectedBaselineOutageValue,
    expectedAvoidedOutageValue,
    annualTotalModeledValue,
    firstYearTotalModeledValue,
    annualEngineeringBreakEven: threshold(annualRecurringCost),
    firstYearEngineeringBreakEven: threshold(annualRecurringCost + setupCost),
  };
}
