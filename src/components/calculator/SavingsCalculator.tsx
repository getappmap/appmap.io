import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { calculateSavings, DEFAULT_INPUTS, type CalculatorInputs } from "@/lib/calculator-model";

type FieldConfig = {
  key: keyof Pick<
    CalculatorInputs,
    | "developers"
    | "changesPerDeveloperYear"
    | "services"
    | "engineerHourlyCost"
    | "annualProductionDefects"
    | "catchPercent"
    | "productionFixHours"
    | "reviewFixHours"
    | "modelCostPerChange"
    | "modelSetupCostPerService"
    | "setupHoursPerService"
    | "reviewMinutesPerChange"
    | "upkeepHoursPerWeek"
    | "outageSharePercent"
    | "outageCostPerHour"
    | "outageHours"
  >;
  label: string;
  min: number;
  max: number;
  step: number;
  helper?: string;
  badge?: string;
};

type OptionalCostKey = "agreedAnnualFee" | "annualCiCost" | "annualStorageCost" | "annualOtherCost";
type NumericKey = FieldConfig["key"] | OptionalCostKey;
type DraftState = Record<NumericKey, string>;

type CalculatorResult = ReturnType<typeof calculateSavings>;
type BreakEven = CalculatorResult["annualEngineeringBreakEven"];

const fieldConfigs: FieldConfig[] = [
  { key: "developers", label: "Developers", min: 1, max: 10000, step: 1 },
  {
    key: "changesPerDeveloperYear",
    label: "Merged changes per developer per year",
    min: 0,
    max: 10000,
    step: 1,
    helper:
      "Merge volume determines review-reading and modeled token costs, not production-defect count.",
  },
  { key: "services", label: "Services", min: 1, max: 1000, step: 1 },
  {
    key: "engineerHourlyCost",
    label: "Engineer hourly cost (USD)",
    min: 0,
    max: 10000,
    step: 1,
    helper: "$90 is an editable planning assumption, not a current salary fact.",
  },
  {
    key: "annualProductionDefects",
    label: "Production defects per year",
    min: 0,
    max: 1000000,
    step: 1,
    helper: "Illustrative annual count. Prefer your own historical count.",
  },
  {
    key: "catchPercent",
    label: "Assumed catch rate (%)",
    min: 0,
    max: 100,
    step: 1,
    badge: "ASSUMPTION",
    helper:
      "Share of production defects you expect to catch before release. Adjust for the coverage you plan; validate in a pilot.",
  },
  {
    key: "productionFixHours",
    label: "Hours to fix after release",
    min: 0,
    max: 10000,
    step: 0.5,
    helper: "Editable planning assumption.",
  },
  {
    key: "reviewFixHours",
    label: "Hours to fix during review",
    min: 0,
    max: 10000,
    step: 0.5,
    helper:
      "Editable planning assumption. Early remediation can be slower, producing a negative result.",
  },
  {
    key: "modelCostPerChange",
    label: "AI model cost per reviewed change (USD)",
    min: 0,
    max: 1000,
    step: 0.01,
    helper: "Modeled token-cost estimate, not an actual billed session.",
  },
  {
    key: "modelSetupCostPerService",
    label: "Modeled model setup cost per service (USD)",
    min: 0,
    max: 1000,
    step: 0.01,
    helper: "Modeled token-cost estimate, not an actual billed session.",
  },
  {
    key: "setupHoursPerService",
    label: "Setup hours per service",
    min: 0,
    max: 10000,
    step: 0.5,
    helper: "Editable labor planning assumption, deducted in year one.",
  },
  {
    key: "reviewMinutesPerChange",
    label: "Review reading minutes per change",
    min: 0,
    max: 10000,
    step: 0.5,
    helper: "Editable labor planning assumption.",
  },
  {
    key: "upkeepHoursPerWeek",
    label: "Upkeep hours per week for the entire team",
    min: 0,
    max: 1000,
    step: 0.5,
    helper: "Editable labor planning assumption for the whole team, not per developer.",
  },
  {
    key: "outageSharePercent",
    label: "Share of production defects associated with outages (%)",
    min: 0,
    max: 100,
    step: 0.1,
    badge: "ASSUMPTION",
  },
  {
    key: "outageCostPerHour",
    label: "Business loss per outage hour (USD)",
    min: 0,
    max: 1000000000,
    step: 100,
    helper: "Supply your own loss estimate excluding engineering labor already counted above.",
  },
  {
    key: "outageHours",
    label: "Hours per outage",
    min: 0,
    max: 100000,
    step: 0.5,
  },
];

const configByKey = Object.fromEntries(
  fieldConfigs.map((config) => [config.key, config]),
) as Record<FieldConfig["key"], FieldConfig>;

const optionalCostFields: { key: OptionalCostKey; label: string }[] = [
  { key: "agreedAnnualFee", label: "Annual AppMap subscription/support (USD)" },
  { key: "annualCiCost", label: "Annual incremental CI cost (USD)" },
  { key: "annualStorageCost", label: "Annual incremental storage cost (USD)" },
  { key: "annualOtherCost", label: "Other annual incremental cost (USD)" },
];

const numericKeys: NumericKey[] = [
  ...fieldConfigs.map((config) => config.key),
  ...optionalCostFields.map((field) => field.key),
];
const optionalKeys = new Set<NumericKey>(optionalCostFields.map((field) => field.key));
function isOptionalCostKey(key: NumericKey): key is OptionalCostKey {
  return optionalKeys.has(key);
}

const initialDrafts = Object.fromEntries(
  numericKeys.map((key) => [key, String(DEFAULT_INPUTS[key] ?? "")]),
) as DraftState;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const decimal = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const money = (value: number) => currency.format(value);
const number = (value: number) => decimal.format(value);

function validationError(key: NumericKey, raw: string): string | null {
  const optional = optionalKeys.has(key);
  if (raw.trim() === "") return optional ? null : "Enter a value.";
  const value = Number(raw);
  if (!Number.isFinite(value)) return "Enter a finite number.";
  if (value < 0) return "Enter zero or more.";
  if (key === "developers" || key === "services") {
    if (!Number.isInteger(value) || value < 1) return "Enter a whole number of at least 1.";
  }
  if (key === "catchPercent" || key === "outageSharePercent") {
    if (value > 100) return "Enter a percentage from 0 to 100.";
  }
  const config = key in configByKey ? configByKey[key as FieldConfig["key"]] : null;
  if (config && value > config.max) return `Enter a value from ${config.min} to ${config.max}.`;
  if (optional && value > 1000000000) return "Enter a value no greater than 1,000,000,000.";
  return null;
}

function ScenarioField({
  config,
  value,
  error,
  onChange,
}: {
  config: FieldConfig;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = `calculator-${config.key}`;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const describedBy = [config.helper ? helperId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="min-w-0 rounded-xl border border-[#2c2353] bg-[#16112b] p-4">
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor={id} className="text-[14px] font-semibold text-[#f2effb]">
          {config.label}
        </label>
        {config.badge ? (
          <span className="rounded-full border border-[#ff07aa]/50 bg-[#ff07aa]/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.5px] text-[#ff8ad2]">
            {config.badge}
          </span>
        ) : null}
      </div>
      {config.helper ? (
        <p id={helperId} className="mt-2 text-[12.5px] leading-[1.55] text-[#a99fc7]">
          {config.helper}
        </p>
      ) : null}
      <div className="mt-3 flex min-w-0 items-center gap-3">
        <input
          type="range"
          aria-label={`${config.label} slider`}
          min={config.min}
          max={config.max}
          step={config.step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-2 min-w-0 flex-1 accent-[#ff07aa]"
        />
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={config.min}
          max={config.max}
          step={config.step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className="w-[112px] flex-none rounded-lg border border-[#2c2353] bg-[#0d0a1a] px-3 py-2 text-right font-mono text-[14px] text-[#f2effb] outline-none focus:border-[#ff07aa] focus:ring-2 focus:ring-[#ff07aa]/25"
        />
      </div>
      {error ? (
        <p id={errorId} className="mt-2 text-[12.5px] font-semibold text-[#fda4a4]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function OptionalCostField({
  label,
  value,
  error,
  onChange,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = `calculator-cost-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  return (
    <div className="rounded-xl border border-[#2c2353] bg-[#16112b] p-4">
      <label htmlFor={id} className="block text-[14px] font-semibold text-[#f2effb]">
        {label}
      </label>
      <p id={helperId} className="mt-2 text-[12.5px] leading-[1.55] text-[#a99fc7]">
        Leave blank if not entered. Enter 0 to explicitly confirm no incremental cost.
      </p>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        max={1000000000}
        step={0.01}
        value={value}
        placeholder="Not entered"
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={`${helperId}${error ? ` ${errorId}` : ""}`}
        className="mt-3 w-full rounded-lg border border-[#2c2353] bg-[#0d0a1a] px-3 py-2 font-mono text-[14px] text-[#f2effb] outline-none placeholder:text-[#8f86b8] focus:border-[#ff07aa] focus:ring-2 focus:ring-[#ff07aa]/25"
      />
      {error ? (
        <p id={errorId} className="mt-2 text-[12.5px] font-semibold text-[#fda4a4]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function LedgerRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-[#2c2353] py-2.5 first:border-t-0">
      <span className="text-[13px] leading-[1.5] text-[#a99fc7]">{label}</span>
      <span className="flex-none text-right font-mono text-[13px] font-semibold text-[#f2effb]">
        {value}
      </span>
    </div>
  );
}

function BreakEvenResult({ label, threshold }: { label: string; threshold: BreakEven }) {
  let detail: string;
  if (threshold.status === "no-positive-per-defect-benefit") {
    detail =
      "Not achievable under these inputs: fixing during review takes at least as long as fixing after release.";
  } else if (threshold.status === "no-reviews") {
    detail =
      "Not achievable under these inputs: zero reviewed changes means there are no modeled review opportunities.";
  } else if (threshold.status === "no-production-defects") {
    detail =
      "Not achievable under these inputs: zero production defects means no defect-remediation benefit is modeled.";
  } else if (threshold.status === "not-achievable-at-100-percent") {
    detail = "Not achievable under these inputs: the required catch rate exceeds 100%.";
  } else {
    detail = `${number(threshold.expectedDefectsNeeded ?? 0)} expected caught defects (${threshold.wholeDefectsNeeded ?? 0} as a whole-defect threshold), requiring a ${number(threshold.catchPercentNeeded ?? 0)}% catch rate under these inputs.`;
  }

  return (
    <div className="border-t border-[#2c2353] py-3 first:border-t-0">
      <div className="text-[13px] font-semibold text-[#f2effb]">{label}</div>
      <p className="mt-1 text-[12.5px] leading-[1.55] text-[#a99fc7]">{detail}</p>
    </div>
  );
}

export function SavingsCalculator() {
  const [drafts, setDrafts] = useState<DraftState>(initialDrafts);
  const [ledgerOpen, setLedgerOpen] = useState(false);
  const [includeOutageValue, setIncludeOutageValue] = useState(false);

  const updateValue = (key: NumericKey, value: string) => {
    setDrafts((current) => ({ ...current, [key]: value }));
  };

  const computed = useMemo(() => {
    const errors: Partial<Record<NumericKey, string>> = {};
    const inputs: CalculatorInputs = { ...DEFAULT_INPUTS, includeOutageValue };
    for (const key of numericKeys) {
      if (
        !includeOutageValue &&
        (key === "outageSharePercent" || key === "outageCostPerHour" || key === "outageHours")
      ) {
        inputs[key] = DEFAULT_INPUTS[key];
        continue;
      }
      const raw = drafts[key];
      const error = validationError(key, raw);
      if (error) {
        errors[key] = error;
        continue;
      }
      if (isOptionalCostKey(key)) {
        inputs[key] = raw.trim() === "" ? null : Number(raw);
      } else {
        inputs[key] = Number(raw);
      }
    }
    if (Object.keys(errors).length > 0) return { errors, result: null };
    try {
      return { errors, result: calculateSavings(inputs) };
    } catch {
      return {
        errors: { developers: "Inputs are too large to produce a finite result." },
        result: null,
      };
    }
  }, [drafts, includeOutageValue]);

  const result = computed.result;
  const field = (key: FieldConfig["key"]) => (
    <ScenarioField
      key={key}
      config={configByKey[key]}
      value={drafts[key]}
      error={computed.errors[key]}
      onChange={(value) => updateValue(key, value)}
    />
  );

  return (
    <div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)]">
        <div className="min-w-0">
          <section aria-labelledby="team-inputs-heading">
            <h2 id="team-inputs-heading" className="text-[24px] font-extrabold text-[#f2effb]">
              Team and remediation scenario
            </h2>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#a99fc7]">
              Use figures for the same proposed rollout: the developers, changes, applications, and
              production defects you plan to cover. The catch rate is the share of those production
              defects you expect review to catch under that coverage. If you change how much code
              you review, revisit the catch-rate assumption.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {field("developers")}
              {field("changesPerDeveloperYear")}
              {field("services")}
              {field("engineerHourlyCost")}
              {field("annualProductionDefects")}
              {field("catchPercent")}
              {field("productionFixHours")}
              {field("reviewFixHours")}
            </div>
          </section>

          <details className="group mt-6 rounded-2xl border border-[#2c2353] bg-[#0d0a1a]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[17px] font-bold text-[#f2effb]">
              <span>Running costs and assumptions</span>
              <span
                aria-hidden="true"
                className="text-[#ff07aa] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <div className="border-t border-[#2c2353] p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {field("modelCostPerChange")}
                {field("modelSetupCostPerService")}
                {field("setupHoursPerService")}
                {field("reviewMinutesPerChange")}
                {field("upkeepHoursPerWeek")}
              </div>
              <h3 className="mt-7 text-[16px] font-bold text-[#f2effb]">Additional annual costs</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#a99fc7]">
                Blank fields are excluded from the estimate and disclosed beside the result. Enter 0
                to confirm zero. The calculator does not infer plan fees from headcount. Review{" "}
                <Link to="/pricing" className="font-semibold text-[#ff07aa] hover:underline">
                  Pricing
                </Link>{" "}
                and agree the appropriate fee and covered scope with AppMap.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {optionalCostFields.map((cost) => (
                  <OptionalCostField
                    key={cost.key}
                    label={cost.label}
                    value={drafts[cost.key]}
                    error={computed.errors[cost.key]}
                    onChange={(value) => updateValue(cost.key, value)}
                  />
                ))}
              </div>
            </div>
          </details>

          <div className="mt-6 rounded-2xl border border-[#2c2353] bg-[#0d0a1a] p-5">
            <label className="flex cursor-pointer items-start gap-3 text-[15px] font-semibold text-[#f2effb]">
              <input
                type="checkbox"
                checked={includeOutageValue}
                onChange={(event) => setIncludeOutageValue(event.target.checked)}
                className="mt-1 h-4 w-4 flex-none accent-[#ff07aa]"
              />
              <span>
                Include optional business impact of outages
                <span className="mt-1 block text-[12.5px] font-normal leading-[1.55] text-[#a99fc7]">
                  Off by default. Turning this on with the defaults adds $0. Expected outage value
                  is shown separately from the engineering result.
                </span>
              </span>
            </label>
            {includeOutageValue ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {field("outageSharePercent")}
                {field("outageCostPerHour")}
                {field("outageHours")}
              </div>
            ) : null}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setDrafts(initialDrafts);
                setIncludeOutageValue(false);
              }}
              className="rounded-lg border border-[#2c2353] px-4 py-2 text-[13.5px] font-semibold text-[#f2effb] hover:border-[#a99fc7]"
            >
              Reset scenario
            </button>
            <p className="max-w-[520px] text-[12.5px] leading-[1.55] text-[#a99fc7]">
              Calculator inputs are processed in your browser and are not submitted by this
              calculator.
            </p>
          </div>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-24" aria-labelledby="scenario-result-heading">
          <div className="rounded-2xl border border-[#ff07aa]/50 bg-[#1c1538] p-5 sm:p-6">
            <div className="text-[12px] font-bold uppercase tracking-[1px] text-[#ff8ad2]">
              {result?.hasUnenteredCosts
                ? "Modeled annual value before unentered costs"
                : "Modeled annual engineering value"}
            </div>
            <h2
              id="scenario-result-heading"
              className="mt-2 text-[24px] font-extrabold text-[#f2effb]"
            >
              Scenario result
            </h2>

            {result ? (
              <>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="rounded-xl border border-[#2c2353] bg-[#0d0a1a] p-4">
                    <div className="text-[12px] font-semibold text-[#a99fc7]">
                      Recurring-year value
                    </div>
                    <div
                      data-testid="recurring-value"
                      className="mt-2 text-[32px] font-extrabold text-[#f2effb]"
                    >
                      {money(result.annualNetEngineeringValue)}
                    </div>
                    <p className="mt-2 text-[12px] text-[#a99fc7]">
                      After recurring costs, before one-time setup.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#2c2353] bg-[#0d0a1a] p-4">
                    <div className="text-[12px] font-semibold text-[#a99fc7]">First-year value</div>
                    <div
                      data-testid="first-year-value"
                      className="mt-2 text-[32px] font-extrabold text-[#f2effb]"
                    >
                      {money(result.firstYearNetEngineeringValue)}
                    </div>
                    <p className="mt-2 text-[12px] text-[#a99fc7]">
                      Recurring value minus {money(result.setupCost)} year-one setup.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[12.5px] leading-[1.55] text-[#a99fc7]">
                  Engineering-hour value represents capacity, not a guaranteed payroll cash
                  reduction. Expected annual defects can be fractional because they are expected
                  values, not observed fractional bugs.
                </p>

                {result.hasUnenteredCosts ? (
                  <div className="mt-5 rounded-xl border border-[#fbbf24]/50 bg-[#fbbf24]/5 p-4">
                    <h3 className="text-[13px] font-bold text-[#fbbf24]">
                      Not entered — excluded from this estimate
                    </h3>
                    <ul className="mt-2 space-y-1 text-[12.5px] text-[#f2effb]">
                      {result.missingCostInputs.map((key) => (
                        <li key={key}>
                          {optionalCostFields.find((field) => field.key === key)?.label}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-[12px] leading-[1.5] text-[#a99fc7]">
                      These blanks count as $0 in the arithmetic. Enter a value or explicitly
                      confirm zero to complete the cost inputs.
                    </p>
                  </div>
                ) : null}

                <div className="mt-5 rounded-xl border border-[#2c2353] bg-[#0d0a1a] p-4">
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.6px] text-[#f2effb]">
                    Engineering-only break-even
                  </h3>
                  <div className="mt-2">
                    <BreakEvenResult
                      label="Recurring year"
                      threshold={result.annualEngineeringBreakEven}
                    />
                    <BreakEvenResult
                      label="First year, including setup"
                      threshold={result.firstYearEngineeringBreakEven}
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    to="/book-a-demo"
                    className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-4 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]"
                  >
                    Discuss your estimate
                  </Link>
                  <span className="text-[12px] text-[#a99fc7]">Your inputs are not sent.</span>
                </div>

                <button
                  type="button"
                  aria-expanded={ledgerOpen}
                  aria-controls="calculator-ledger"
                  onClick={() => setLedgerOpen((open) => !open)}
                  className="mt-5 text-[13.5px] font-semibold text-[#f2effb] underline decoration-[#ff07aa] underline-offset-4 lg:hidden"
                >
                  {ledgerOpen ? "Hide cost breakdown" : "Show cost breakdown"}
                </button>
                <div
                  id="calculator-ledger"
                  className={`mt-5 gap-5 xl:grid-cols-2 lg:grid ${ledgerOpen ? "grid" : "hidden"}`}
                >
                  <div>
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.6px] text-[#f2effb]">
                      Annual value and recurring costs
                    </h3>
                    <div className="mt-2">
                      <LedgerRow
                        label="Gross remediation value"
                        value={money(result.grossEngineeringValue)}
                      />
                      <LedgerRow
                        label="Review-reading labor"
                        value={money(result.annualReviewLaborCost)}
                      />
                      <LedgerRow label="Upkeep labor" value={money(result.annualUpkeepLaborCost)} />
                      <LedgerRow label="Model costs" value={money(result.annualModelCost)} />
                      <LedgerRow
                        label="Entered subscription/support, CI, storage, and other"
                        value={money(result.enteredAdditionalAnnualCosts)}
                      />
                      <LedgerRow
                        label="Total recurring cost"
                        value={money(result.annualRecurringCost)}
                      />
                      <LedgerRow
                        label="Net recurring engineering value"
                        value={money(result.annualNetEngineeringValue)}
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.6px] text-[#f2effb]">
                      One-time setup and capacity
                    </h3>
                    <div className="mt-2">
                      <LedgerRow label="Setup labor" value={money(result.setupLaborCost)} />
                      <LedgerRow label="Setup model cost" value={money(result.setupModelCost)} />
                      <LedgerRow label="Total one-time setup" value={money(result.setupCost)} />
                      <LedgerRow
                        label="Net first-year engineering value"
                        value={money(result.firstYearNetEngineeringValue)}
                      />
                      <LedgerRow
                        label="Recurring net engineering capacity"
                        value={`${number(result.annualNetEngineeringHours)} hours`}
                      />
                      <LedgerRow
                        label="First-year net engineering capacity"
                        value={`${number(result.firstYearNetEngineeringHours)} hours`}
                      />
                    </div>
                  </div>
                </div>

                {includeOutageValue ? (
                  <div className="mt-5 rounded-xl border border-[#8b5cf6]/50 bg-[#8b5cf6]/5 p-4">
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.6px] text-[#c9c1ea]">
                      Optional expected outage value
                    </h3>
                    <div
                      data-testid="outage-value"
                      className="mt-2 text-[26px] font-extrabold text-[#f2effb]"
                    >
                      {money(result.expectedAvoidedOutageValue)}
                    </div>
                    <p className="mt-2 text-[12.5px] leading-[1.55] text-[#a99fc7]">
                      Separate from the engineering result. This is an editable business-impact
                      scenario, not a measured outage-avoidance rate.
                    </p>
                  </div>
                ) : null}
              </>
            ) : (
              <p className="mt-5 rounded-xl border border-[#fda4a4]/50 bg-[#fda4a4]/5 p-4 text-[14px] leading-[1.6] text-[#f2effb]">
                Complete the highlighted inputs with finite values inside their bounds to update the
                scenario. Empty required fields are not treated as zero.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
