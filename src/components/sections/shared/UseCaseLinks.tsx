import { cases } from "./useCases";

const riskCopy = {
  "/use-cases/security": {
    category: "Security",
    headline: "Detect data leakage and missing access controls.",
  },
  "/use-cases/regression-testing": {
    category: "Regression analysis",
    headline: "Identify behavioral drift across releases.",
  },
  "/use-cases/financial-services": {
    category: "Transaction integrity",
    headline: "Catch incorrect calculations and unintended data changes.",
  },
};

export function UseCaseLinks() {
  return (
    <nav aria-label="Runtime review examples" className="mx-auto max-w-[1120px]">
      <h2 className="text-2xl font-bold text-am-ink">See what AI code reviews can miss.</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {cases.map((item) => (
          <a
            key={item.path}
            href={item.path}
            id={"anchor" in item ? item.anchor : undefined}
            className="scroll-mt-24 border-t border-am-line py-4 text-am-ink hover:text-am-brand"
          >
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-am-brand">
              {riskCopy[item.path].category} →
            </span>
            <span className="text-lg font-semibold">{riskCopy[item.path].headline}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
