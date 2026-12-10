import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { SavingsCalculator } from "@/components/calculator/SavingsCalculator";

const title = "AppMap Pricing: Community, Team, and Enterprise";
const description =
  "Community is free for eligible users. Team adds priority support at $15 per developer per month. Enterprise is required for centrally managed deployment in your environment.";
const url = "https://appmap.io/pricing";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Code changes outrun our understanding. See how every change behaves before it merges.",
      },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://appmap.io/marketing-assets/og/og-card.png" },
      {
        name: "twitter:image:alt",
        content:
          "Code changes outrun our understanding. See how every change behaves before it merges.",
      },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: PricingPage,
});

const primaryBtn =
  "inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-4 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]";
const accent = "font-semibold text-[#ff07aa] hover:underline";

function Check() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="mt-[3px] h-4 w-4 flex-none text-[#ff07aa]"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M8.143 13.314 4.9 10.07l-1.414 1.415 4.657 4.656L18.657 5.628 17.243 4.214z"
      />
    </svg>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((b) => (
        <li key={b} className="flex gap-3 text-[14.5px] leading-[1.55] text-[#f2effb]">
          <Check />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

const community = [
  "The AppMap skills for your coding agent, free and open source",
  "CLI-based recording, investigation, and behavioral review",
  "Interactive diagrams of recorded behavior",
  "AppMap Gold Traces, versioned with your code",
  "Local recording and review in CI on your own repositories",
  "Optional VS Code and JetBrains diagram views",
  "Community support",
];

const team = [
  "Everything in Community. Same core product, no feature gates",
  "Priority help with installation and configuration",
  "Support for repeatable recording and behavioral review",
  "Gold Trace and review workflow assistance",
  "Faster answers from the AppMap team",
];

const enterprise = [
  "Organizational rollout and configuration",
  "Organization-registered installs and internal distribution",
  "Offline installation and activation support",
  "Organization-managed IDE telemetry to your Splunk endpoint",
  "Supported CI enforcement across repositories",
  "Customization for your stack: rules, security labels, integrations, language priorities",
  "Training and an agreed SLA",
];

const whenYouNeed = [
  "You deploy AppMap to developers centrally, rather than developers choosing it themselves.",
  "You need organizational rollout, internal distribution, offline installation, or organization-managed IDE telemetry to your Splunk endpoint.",
  "You need supported CI enforcement, customization, training, or an agreed SLA.",
];

const planFaqs = [
  {
    q: "Can I use the CLI and skills on Community?",
    a: "Yes. Community includes the AppMap CLI and skills for eligible users: personal use, education, noncommercial open-source projects, and businesses below both size and revenue thresholds. An editor extension is not required.",
  },
  {
    q: "Does running a review in CI require Enterprise?",
    a: "No. Community and Team include behavioral review on your own repositories, including CI. Enterprise covers centrally managed deployment and the organization-wide controls and services described on this page. Contact AppMap to confirm the deployment scope.",
  },
  {
    q: "When is a paid subscription required?",
    a: "A paid subscription is required for professional use in businesses with 250 or more employees or at least $10 million in annual revenue, and for government entities. The licenses of AppMap’s open-source components remain unchanged.",
  },
  {
    q: "How is the developer count determined?",
    a: "Contact AppMap to agree the covered developer count and scope before purchase.",
  },
];

function PricingPage() {
  return (
    <div className="min-h-screen bg-[#0d0a1a] text-[#f2effb]">
      <Header />
      <main>
        <section className="px-6 pt-16 pb-10">
          <div className="mx-auto max-w-[1040px]">
            <div className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#ff07aa]">
              Pricing
            </div>
            <h1 className="mt-4 max-w-[900px] text-[40px] font-extrabold leading-[1.05] tracking-[-1.5px] text-[#f2effb] sm:text-[54px]">
              Runtime evidence for your agent. Support for your team.
            </h1>
            <p className="mt-5 max-w-[820px] text-[17px] leading-[1.65] text-[#a99fc7]">
              Start with the AppMap CLI and skills. Community is free for eligible users.
              Team adds priority support at $15 per developer per month. Enterprise supports
              centrally managed deployment in your environment.
            </p>
          </div>
        </section>

        <section className="px-6 pb-14">
          <div className="mx-auto grid max-w-[1120px] gap-6 md:grid-cols-3">
            {/* Community */}
            <div className="flex flex-col rounded-2xl border border-[#2c2353] bg-[#1c1538] p-8">
              <h2 className="text-[22px] font-bold text-[#f2effb]">Community</h2>
              <div className="mt-4 text-[40px] font-extrabold leading-none text-[#f2effb]">
                Free
              </div>
              <p className="mt-3 text-[14px] text-[#a99fc7]">
                For personal use, education, noncommercial open-source projects, and businesses
                with fewer than 250 employees and less than $10 million in annual revenue.
              </p>
              <div className="mt-6 border-t border-[#2c2353]" />
              <Bullets items={community} />
              <div className="mt-8 flex-1" />
              <Link to="/get-appmap" className={primaryBtn}>
                Try with your agent
              </Link>
            </div>

            {/* Team */}
            <div className="flex flex-col rounded-2xl border border-[#2c2353] bg-[#1c1538] p-8">
              <h2 className="text-[22px] font-bold text-[#f2effb]">Team</h2>
              <div className="mt-4 flex h-[40px] items-end text-[40px] font-extrabold leading-none text-[#f2effb]">
                $15
                <span className="ml-2 pb-[3px] text-[14px] font-semibold text-[#a99fc7]">
                  per developer per month
                </span>
              </div>
              <p className="mt-3 text-[14px] text-[#a99fc7]">
                For organizations that want priority support with AppMap. A paid subscription is
                required for professional use in businesses with 250 or more employees or at least
                $10 million in annual revenue, and for government entities.
              </p>
              <div className="mt-6 border-t border-[#2c2353]" />
              <Bullets items={team} />
              <div className="mt-8 flex-1" />
              <a href="mailto:info@appmap.io" className={primaryBtn}>
                Get Team
              </a>
            </div>

            {/* Enterprise */}
            <div className="flex flex-col rounded-2xl border border-[#2c2353] bg-[#1c1538] p-8">
              <h2 className="text-[22px] font-bold text-[#f2effb]">Enterprise</h2>
              <div className="mt-4 flex h-[40px] items-center text-[28px] font-extrabold leading-none text-[#f2effb]">
                Contact us
              </div>
              <p className="mt-3 text-[14px] text-[#a99fc7]">
                Required when an organization deploys AppMap centrally.
              </p>
              <div className="mt-6 border-t border-[#2c2353]" />
              <Bullets items={enterprise} />
              <div className="mt-8 flex-1" />
              <Link to="/book-a-demo" className={primaryBtn}>
                Book a Demo
              </Link>
              <p className="mt-3 text-center text-[13.5px] text-[#a99fc7]">
                or email{" "}
                <a href="mailto:info@appmap.io" className={accent}>
                  info@appmap.io
                </a>
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="account-subscriptions" className="px-6 pb-14">
          <div className="mx-auto max-w-[1120px] rounded-2xl border border-am-line bg-am-bg2 p-6 sm:p-8">
            <h2 id="account-subscriptions" className="text-[22px] font-bold text-am-ink">
              Account and subscriptions
            </h2>
            <p className="mt-3 max-w-[760px] text-[15px] leading-relaxed text-am-muted">
              Sign in to your AppMap account to view subscription options or manage existing billing.
              See the subscription guide for the steps to subscribe or manage your payment details.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <a href="https://getappmap.com" className="font-semibold text-am-ink underline underline-offset-4">
                Sign in to manage subscriptions
              </a>
              <a href="/docs/reference/subscriptions.html" className="font-semibold text-am-ink underline underline-offset-4">
                Subscription and billing guide
              </a>
            </div>
          </div>
        </section>

        <section className="border-t border-am-line bg-am-bg2 px-6 py-16">
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-[28px] font-extrabold text-am-ink sm:text-[34px]">
              What could catching problems earlier save your team?
            </h2>
            <p className="mt-4 max-w-[820px] text-[17px] leading-[1.65] text-am-muted">
              Use your team&apos;s numbers to compare the cost of review with the cost of fixing
              problems in production.
            </p>
            <div className="mt-8">
              <SavingsCalculator />
            </div>
            <Link
              to="/savings-calculator"
              hash="methodology"
              className="mt-6 inline-block text-[13px] text-am-brand hover:underline"
            >
              How this estimate works
            </Link>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-[1040px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              When you need Enterprise
            </h2>
            <div className="mt-6 rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
              <ul className="space-y-3">
                {whenYouNeed.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-[1.55] text-[#a99fc7]">
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 max-w-[820px] text-[14px] leading-[1.6] text-[#a99fc7]">
              Using a hosted coding agent is an execution-location choice, not an Enterprise
              trigger. Basic telemetry controls do not require Enterprise.
            </p>
            <p className="mt-6 max-w-[820px] text-[16px] font-semibold leading-[1.6] text-[#f2effb]">
              The{" "}
              <a
                href="https://github.com/getappmap/skills/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
                className={accent}
              >
                AppMap skills are free and open source
              </a>
              . Enterprise adds centrally managed deployment, organizational controls, and support
              for your environment.
            </p>
          </div>
        </section>

        <section className="border-t border-[#2c2353] bg-[#16112b] px-6 py-20">
          <div className="mx-auto max-w-[1040px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Choose the right plan
            </h2>
            <div className="mt-7 divide-y divide-[#2c2353] rounded-2xl border border-[#2c2353] bg-[#1c1538]">
              {planFaqs.map((faq) => (
                <details key={faq.q} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#f2effb]">
                    <span>{faq.q}</span>
                    <span className="text-[#ff07aa] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[850px] text-[14.5px] leading-[1.65] text-[#a99fc7]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
            <p className="mt-5 max-w-[850px] text-[13.5px] leading-[1.6] text-[#a99fc7]">
              Model and execution costs depend on your chosen coding agent and environment.
            </p>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto max-w-[1040px] rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6 sm:p-8">
            <div className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff07aa]">
              Plan your rollout
            </div>
            <h2 className="mt-3 text-[26px] font-extrabold tracking-[-0.7px] text-[#f2effb] sm:text-[32px]">
              Review the deployment, then talk to us.
            </h2>
            <p className="mt-3 max-w-[780px] text-[15.5px] leading-[1.65] text-[#a99fc7]">
              Start with the architecture and security details, then contact AppMap to confirm the
              covered developer count and deployment scope.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/savings-calculator"
                className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-4 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]"
              >
                Estimate your team&apos;s value
              </Link>
              <Link
                to="/architecture"
                className="rounded-lg border border-[#2c2353] px-4 py-2.5 text-[14px] font-semibold text-[#f2effb] transition hover:border-[#a99fc7]"
              >
                Review the architecture
              </Link>
              <Link
                to="/security-faq"
                className="rounded-lg border border-[#2c2353] px-4 py-2.5 text-[14px] font-semibold text-[#f2effb] transition hover:border-[#a99fc7]"
              >
                Read the Security FAQ
              </Link>
              <Link
                to="/enterprise"
                className="rounded-lg border border-[#2c2353] px-4 py-2.5 text-[14px] font-semibold text-[#f2effb] transition hover:border-[#a99fc7]"
              >
                Explore Enterprise
              </Link>
              <Link
                to="/book-a-demo"
                className="rounded-lg bg-gradient-to-r from-[#ff07aa] to-[#a21caf] px-4 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_30px_-6px_rgba(255,7,170,0.55)]"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-[1040px] text-center">
            <p className="text-[13px] text-[#a99fc7]">
              By downloading and using AppMap you agree to the{" "}
              <a
                href="https://appmap.io/community/terms-and-conditions.html"
                target="_blank"
                rel="noopener noreferrer"
                className={accent}
              >
                terms and conditions
              </a>
              . The licenses of AppMap’s open-source components remain unchanged.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
