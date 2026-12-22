import { createFileRoute } from "@tanstack/react-router";
import { guideHead } from "@/components/guideHead";
import { ReviewGuide } from "@/components/ReviewGuide";
const path = "/compare/greptile-trex";
export const Route = createFileRoute("/compare/greptile-trex")({
  head: () => guideHead(path),
  component: Trex,
});
function Trex() {
  return (
    <ReviewGuide
      path={path}
      heading="Greptile TREX vs AppMap"
      intro="A payment retry returns success. Did the application write a second payment? Use that question to evaluate what each tool can verify before a merge."
    >
      <h2>Two ways to investigate a pull request</h2>
      <p>
        <a href="https://www.greptile.com/trex">Greptile TREX</a> selects behavior to exercise,
        writes tests and runs them in a sandbox. When it finds a failure, it posts evidence on the
        pull request. Its <a href="https://www.greptile.com/blog/trex">launch notes</a> describe
        artifacts including logs, API traces and reproduction scripts.
      </p>
      <p>
        With AppMap, your agent runs a scenario in your development or CI environment. AppMap
        instrumentation records calls, HTTP requests and SQL queries. Your agent compares the runs,
        and you can inspect the sequence of operations that led to the result.
      </p>
      <h2>Try the same payment retry in both tools</h2>
      <div className="grid gap-7 md:grid-cols-2 md:items-center">
        <img
          src="/marketing-assets/review/second-write.webp"
          width={1254}
          height={1254}
          loading="lazy"
          alt="Illustrative trace of one request triggering one SQL write before a change and two afterward."
          className="rounded-xl"
        />
        <ol className="list-decimal pl-6">
          <li>
            Use a test database and a simulated payment provider. Start both revisions with
            identical data.
          </li>
          <li>
            Submit the same synthetic payment twice with the same idempotency key. Check that the
            retry path actually ran.
          </li>
          <li>
            Compare the responses, recorded queries and final payment rows. A second write could be
            an audit entry. Verify whether a duplicate payment persisted.
          </li>
          <li>
            Ask each reviewer to identify the responsible call and link to the evidence. Mark paths
            that did not run as unverified.
          </li>
        </ol>
      </div>
      <h2>What counts as a useful finding?</h2>
      <p>
        A reviewer should be able to reproduce the request, see which operation changed and decide
        whether it violated the business rule. Keep the test and rerun it after the fix. With{" "}
        <a href="/gold-traces">AppMap Gold Traces</a>, you can save the approved, sanitized
        recording in Git for the next review.
      </p>
      <p>
        This is an evaluation scenario, not a head-to-head test result. Check{" "}
        <a href="/features#compatibility">language support</a> and whether the test environment can
        reach the dependencies your scenario needs.
      </p>
    </ReviewGuide>
  );
}
