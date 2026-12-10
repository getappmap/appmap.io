import assert from "node:assert/strict";
import test from "node:test";
import { calculateSavings, DEFAULT_INPUTS } from "./calculator-model.ts";

const run = (patch = {}) => calculateSavings({ ...DEFAULT_INPUTS, ...patch });
const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} differs from ${expected}`);

test("default reproduces the supplied screenshot with an independently checked cost ledger", () => {
  const x = run();
  assert.equal(x.annualChanges, 2500);
  assert.equal(x.expectedCaughtDefects, 62.5);
  // 250 baseline defects cost 2,500 hours; 187.5 remaining defects plus 62.5 early fixes cost 1,968.75 hours.
  assert.equal(x.baselineRemediationHours, 2500);
  assert.equal(x.remainingProductionRemediationHours + x.earlyRemediationHours, 1968.75);
  assert.equal(x.remediationHoursSaved, 531.25);
  assert.equal(x.annualRecurringCost, 17055);
  assert.equal(x.setupCost, 7231);
  assert.equal(x.annualNetEngineeringValue, 30757.5);
  assert.equal(x.firstYearNetEngineeringValue, 23526.5);
  assert.equal(x.annualNetEngineeringHours, 354.25);
  assert.equal(x.hasUnenteredCosts, true);
  assert.equal(x.missingCostInputs.length, 4);
});

test("zero catch or zero production defects retains operating costs and removes benefits", () => {
  for (const patch of [{ catchPercent: 0 }, { annualProductionDefects: 0 }]) {
    const x = run(patch);
    assert.equal(x.expectedCaughtDefects, 0);
    assert.equal(x.grossEngineeringValue, 0);
    assert.equal(x.annualNetEngineeringValue, -17055);
    assert.equal(x.firstYearNetEngineeringValue, -24286);
  }
  assert.equal(
    run({ annualProductionDefects: 0 }).annualEngineeringBreakEven.catchPercentNeeded,
    null,
  );
});

test("an early fix that takes longer produces an adverse result rather than a zero-clamped benefit", () => {
  const x = run({ reviewFixHours: 20 });
  assert.equal(x.remediationHoursSaved, -625);
  assert.equal(x.grossEngineeringValue, -56250);
  assert.equal(x.annualNetEngineeringValue, -73305);
  assert.equal(x.annualEngineeringBreakEven.status, "no-positive-per-defect-benefit");
});

test("agreed fees and infrastructure costs reduce both periods dollar-for-dollar; explicit zero is distinct from unknown", () => {
  const baseline = run();
  const x = run({
    agreedAnnualFee: 9000,
    annualCiCost: 1000,
    annualStorageCost: 100,
    annualOtherCost: 200,
  });
  assert.equal(x.enteredAdditionalAnnualCosts, 10300);
  assert.equal(x.annualNetEngineeringValue, baseline.annualNetEngineeringValue - 10300);
  assert.equal(x.firstYearNetEngineeringValue, baseline.firstYearNetEngineeringValue - 10300);
  assert.equal(x.hasUnenteredCosts, false);
  assert.equal(
    run({ agreedAnnualFee: 0, annualCiCost: 0, annualStorageCost: 0, annualOtherCost: 0 })
      .hasUnenteredCosts,
    false,
  );
});

test("additional service setup affects the first year only", () => {
  const x = run({ services: 11 });
  close(x.annualNetEngineeringValue, 30757.5);
  close(x.firstYearNetEngineeringValue, 23526.5 - 723.1);
  close(x.setupModelCost, 34.1);
});

test("break-even is checked on each side of the threshold and first-year setup raises it", () => {
  const x = run();
  assert.equal(x.annualEngineeringBreakEven.wholeDefectsNeeded, 23);
  assert.equal(x.firstYearEngineeringBreakEven.wholeDefectsNeeded, 32);
  assert.ok(run({ catchPercent: (22 / 250) * 100 }).annualNetEngineeringValue < 0);
  assert.ok(run({ catchPercent: (23 / 250) * 100 }).annualNetEngineeringValue > 0);
  close(
    run({ catchPercent: x.annualEngineeringBreakEven.catchPercentNeeded })
      .annualNetEngineeringValue,
    0,
  );
  close(
    run({ catchPercent: x.firstYearEngineeringBreakEven.catchPercentNeeded })
      .firstYearNetEngineeringValue,
    0,
  );
  assert.equal(
    run({ annualProductionDefects: 1 }).annualEngineeringBreakEven.status,
    "not-achievable-at-100-percent",
  );
});

test("outage expected counts are fractional scenarios and never change the engineering result", () => {
  const x = run({ includeOutageValue: true, outageCostPerHour: 1000000 });
  assert.equal(x.expectedBaselineOutages, 2.5);
  assert.equal(x.expectedAvoidedOutages, 0.625);
  assert.equal(x.expectedAvoidedOutageValue, 625000);
  assert.equal(x.annualNetEngineeringValue, 30757.5);
  assert.equal(x.annualTotalModeledValue, 655757.5);
  assert.equal(run({ includeOutageValue: false }).expectedAvoidedOutageValue, 0);
  assert.equal(run({ includeOutageValue: true }).expectedAvoidedOutageValue, 0);
});

test("change volume affects review cost independently of historical production-defect count", () => {
  const x = run({ changesPerDeveloperYear: 100 });
  assert.equal(x.expectedCaughtDefects, 62.5);
  assert.equal(x.grossEngineeringValue, 47812.5);
  assert.equal(x.annualModelCost, 2250);
  assert.equal(x.annualReviewLaborCost, 22500);
  assert.equal(run({ changesPerDeveloperYear: 0 }).expectedCaughtDefects, 0);
});

test("negative, non-finite, and impossible percentage inputs are rejected", () => {
  for (const patch of [
    { engineerHourlyCost: -1 },
    { annualProductionDefects: NaN },
    { annualCiCost: -1 },
    { catchPercent: 101 },
    { outageSharePercent: 101 },
    { services: 1.5 },
    { developers: Infinity },
  ]) {
    assert.throws(() => run(patch), RangeError);
  }
});
