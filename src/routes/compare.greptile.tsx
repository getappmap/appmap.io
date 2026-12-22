import { createFileRoute } from "@tanstack/react-router";
import { guideHead } from "@/components/guideHead";
import { ReviewGuide } from "@/components/ReviewGuide";
const path = "/compare/greptile";
export const Route = createFileRoute("/compare/greptile")({
  head: () => guideHead(path),
  component: Compare,
});
function Compare() {
  return (
    <ReviewGuide
      path={path}
      heading="AppMap vs Greptile"
      intro="Greptile reviews pull requests for your team. AppMap gives your existing coding agent a recording of what changed inside the application. Which approach fits your review process?"
    >
      <h2>Where the review happens</h2>
      <div className="overflow-x-auto rounded-xl border border-[#45335f]">
        <table className="w-full text-left text-sm leading-6 [&_th]:text-white [&_th]:p-4 [&_td]:p-4 [&_td]:align-top">
          <thead className="bg-[#241a40]">
            <tr>
              <th>Decision</th>
              <th>Greptile</th>
              <th>AppMap</th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "Who reviews the PR?",
                "Greptile analyzes the change and posts findings in the PR.",
                "Your coding agent compares recorded runs. Reviewers can inspect the underlying calls and queries.",
              ],
              [
                "How do you check behavior?",
                "TREX creates tests and runs them in a sandbox.",
                "Run a scenario on both revisions or compare a fresh trace with an approved Gold Trace.",
              ],
              [
                "Where does it run?",
                "Greptile offers hosted review and Enterprise self-hosting. Confirm TREX availability for your deployment.",
                "Record in a developer workspace or CI. Your agent’s model settings determine what goes to its provider.",
              ],
              [
                "What do you budget for?",
                "Review credits, runtime runs and any subscription or enterprise agreement.",
                "Developer seats plus the model and infrastructure you use. Centrally managed rollouts require Enterprise.",
              ],
            ].map(([k, a, b]) => (
              <tr className="border-t border-[#45335f]" key={k}>
                <th scope="row" className="align-top">
                  {k}
                </th>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Greptile pricing compared with AppMap Pro</h2>
      <p>
        Consider one developer reviewing 20 pull requests in a month. At Greptile’s standard Pro
        rate of $1 per credit, 20 Base reviews cost $20. Adding one TREX run at three credits to
        each review brings the total to $80. Running TREX on just five of those PRs would bring it
        to $35.
      </p>
      <p>
        AppMap Pro costs $15 per developer per month on monthly billing. AppMap charges no
        per-review fee. Add your own agent, inference and execution costs to estimate your total.
      </p>
      <p>
        These examples cover different services. They exclude free credits, repeat runs and
        discounts. Greptile offers 80% off eligible credit costs with ChatGPT sign-in. Its
        single-developer Core subscription includes unlimited Lite reviews.
      </p>
      <h2>Which should you trial?</h2>
      <p>
        Start with Greptile if you want automatic PR feedback across repositories. Try AppMap if you
        already have an agent and want to trace a request through your application, inspect database
        side effects or keep a record of approved behavior in Git. You can also run AppMap on a
        change flagged by another reviewer.
      </p>
      <p>
        Compare the <a href="/pricing">AppMap plans</a> and{" "}
        <a href="/security-faq">data handling details</a> with{" "}
        <a href="https://www.greptile.com/pricing">Greptile pricing</a>, its{" "}
        <a href="https://www.greptile.com/docs/introduction">review workflow</a> and{" "}
        <a href="https://www.greptile.com/trex">TREX</a>. Prices checked December 21, 2026.
      </p>
    </ReviewGuide>
  );
}
