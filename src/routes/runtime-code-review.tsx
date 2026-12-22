import { createFileRoute } from "@tanstack/react-router";
import { guideHead } from "@/components/guideHead";
import { ReviewGuide } from "@/components/ReviewGuide";
import { HeroBehaviorComparison } from "@/components/sections/home/HeroBehaviorComparison";
const path = "/runtime-code-review";
export const Route = createFileRoute("/runtime-code-review")({
  head: () => guideHead(path),
  component: Guide,
});
function Guide() {
  return (
    <ReviewGuide
      path={path}
      heading="What is runtime code review?"
      intro="Runtime code review compares what an application does when it runs before and after a code change. A reviewer can follow a request from the API through function calls to the database and check whether the side effects were intended."
    >
      <h2>The API returned success. Two sections disappeared.</h2>
      <p>
        In this example, a save request contained an invalid section ID. The application stored a
        null value, deleted two existing sections and returned HTTP 204. Checking the response alone
        would have missed the loss. After the fix, the application rejected the request and
        preserved both sections.
      </p>
      <HeroBehaviorComparison />
      <h2>Run a review with your coding agent</h2>
      <ol className="max-w-3xl list-decimal pl-6">
        <li>
          Choose a behavior the change should preserve. For the save request, invalid input should
          leave existing sections intact.
        </li>
        <li>
          Find an integration test that reaches the affected code. Add the missing scenario if the
          test covers only valid requests.
        </li>
        <li>
          Run the test on both revisions from the same starting state. Compare the recorded
          requests, calls and SQL, then confirm the final database state.
        </li>
        <li>
          Attach the relevant diagram to your review. Describe the observed change, why it matters
          and which paths remain untested.
        </li>
      </ol>
      <h2>A prompt for your next pull request</h2>
      <blockquote className="mb-6 max-w-3xl border-l-2 border-[#ff07aa] bg-[#1c1534] p-6 text-white">
        Use AppMap to run the same integration scenario on the base and proposed revisions. Show me
        any new writes, missing authorization checks or repeated requests. Link each finding to the
        recorded call that supports it. List any paths you could not exercise.
      </blockquote>
      <p>
        Start with <a href="/get-appmap">AppMap Analyze</a> or the{" "}
        <a href="/cli-quickstart">CLI quickstart</a>. Keep sensitive recordings local and sanitize
        anything you share.
      </p>
      <h2>How does this complement static review?</h2>
      <p>
        Static analysis can flag risky code on paths your tests never reach. A recording shows which
        paths ran for the inputs you supplied. Use both when a change touches{" "}
        <a href="/use-cases/security">account isolation</a> or could break an{" "}
        <a href="/use-cases/regression-testing">existing user workflow</a>.
      </p>
    </ReviewGuide>
  );
}
