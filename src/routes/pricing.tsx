import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";

const title = "AppMap Pricing: Community, Pro, Teams and Enterprise";
const description =
  "Community is free for personal, noncommercial use only. Pro covers professional use and priority support for $15 per developer per month. Enterprise is required for centrally managed deployment in your environment.";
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
  "Start with AppMap Analyze on a personal project",
  "Record a workflow and inspect a diagram",
  "Check a single change using before-and-after recordings",
  "Self-service docs and community discussions",
];

const pro = [
  "Everything in Community for professional use",
  "Priority help setting up AppMap’s Gold Traces",
  "Reuse approved baselines across pull requests",
  "Priority support for recording and CI review issues",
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


const planFaqs = [
  {
    q: "Do I need a paid plan to create an API key?",
    a: "No. You can create a key for a personal project on Community. Each developer should use their own key. Creating a key does not start a subscription.",
  },
  {
    q: "Can I use the CLI and skills on Community?",
    a: "Yes. Start with AppMap Analyze. Community includes documentation and peer support. Choose Pro for priority troubleshooting with the AppMap team.",
  },
  {
    q: "Does running a review in CI require Enterprise?",
    a: "No. You can use CI or a hosted coding agent on any plan. Pro includes priority help with reviews in your own CI workflows. Enterprise covers centrally managed deployment and the organization-wide controls and services described on this page. Contact AppMap to confirm the deployment scope.",
  },
  {
    q: "Which plan should I choose for work?",
    a: "Choose Pro for professional use of AppMap’s proprietary software, even if you work alone. Centrally managed deployments require Enterprise. Existing agreements continue under their terms. The licenses of AppMap’s open-source components remain unchanged.",
  },
  {
    q: "How is the developer count determined?",
    a: "Choose one Pro seat per developer. For Teams, adjust the quantity before paying and contact support for help assigning seats. For centrally managed deployments, contact us about Enterprise.",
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
              Choose how you’ll use AppMap.
            </h1>
            <p className="mt-5 max-w-[820px] text-[17px] leading-[1.65] text-[#a99fc7]">
              Use Community for personal projects, Pro for individual work, or Teams for multiple Pro seats. Choose Enterprise for centrally managed or air-gapped deployments.
            </p>
          </div>
        </section>

        <section className="px-6 pb-14">
          <div className="mx-auto grid max-w-[1320px] gap-5 md:grid-cols-2 xl:grid-cols-4">
            {/* Community */}
            <div className="flex flex-col rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
              <h2 className="text-[22px] font-bold text-[#f2effb]">Community</h2>
              <div className="mt-4 text-[40px] font-extrabold leading-none text-[#f2effb]">
                Free
              </div>
              <p className="mt-3 text-[14px] text-[#a99fc7]">
                For personal projects and student coursework. Noncommercial use only.
              </p>
              <div className="mt-6 border-t border-[#2c2353]" />
              <Bullets items={community} />
              <div className="mt-8 flex-1" />
              <Link to="/get-appmap" className={primaryBtn}>
                Try AppMap Analyze
              </Link>
            </div>

            {/* Pro */}
            <div id="pro" className="scroll-mt-24 flex flex-col rounded-2xl border border-[#ff48b8] bg-[#1c1538] p-6">
              <h2 className="text-[22px] font-bold text-[#f2effb]">Pro</h2>
              <div className="mt-4 flex h-[40px] items-end text-[40px] font-extrabold leading-none text-[#f2effb]">
                $15
                <span className="ml-2 pb-[3px] text-[14px] font-semibold text-[#a99fc7]">
                  /month/dev
                </span>
              </div>
              <p className="mt-3 text-[14px] text-[#a99fc7]">
                For individual developers and consultants using AppMap professionally.
              </p>
              <div className="mt-6 border-t border-[#2c2353]" />
              <Bullets items={pro} />
              <div className="mt-8 flex-1" />
              <p className="mb-3 text-sm leading-relaxed text-[#c6bfdf]">
                One developer by default.
              </p>
              <a href="https://buy.stripe.com/14k3dBewneFS4lW8ww" className={primaryBtn}>
                Get Pro · $15/month/dev
              </a>
              <a href="https://buy.stripe.com/00g5lJ5ZRbtGdWw6op" className="mt-3 block rounded-lg border border-[#a99fc7] px-3 py-2.5 text-center text-sm font-semibold text-white hover:border-white">
                Get Pro · $144/year/dev
              </a>
              <p className="mt-2 text-center text-sm text-[#c6bfdf]">$12/month/dev billed annually. Save 20%.</p>
            </div>

            <div id="teams" className="scroll-mt-24 flex flex-col rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
              <h2 className="text-[22px] font-bold text-[#f2effb]">Teams</h2>
              <div className="mt-4 flex h-[40px] items-end text-[40px] font-extrabold leading-none text-[#f2effb]">
                $15<span className="ml-2 pb-[3px] text-[14px] font-semibold text-[#a99fc7]">/month/dev</span>
              </div>
              <p className="mt-3 text-[14px] text-[#a99fc7]">For teams buying multiple Pro seats together.</p>
              <div className="mt-6 border-t border-[#2c2353]" />
              <Bullets items={["Pro for each developer", "One subscription for multiple seats", "Individual API keys", "Help setting up shared Gold Traces"]} />
              <div className="mt-8 flex-1" />
              <p className="mb-3 text-sm leading-relaxed text-[#c6bfdf]">Select your seat count in Stripe. Checkout starts at one.</p>
              <a href="https://buy.stripe.com/14k3dBewneFS4lW8ww" className={primaryBtn}>Buy seats · $15/month/dev</a>
              <a href="https://buy.stripe.com/00g5lJ5ZRbtGdWw6op" className="mt-3 block rounded-lg border border-[#a99fc7] px-3 py-2.5 text-center text-sm font-semibold text-white hover:border-white">
                Buy seats · $144/year/dev
              </a>
              <p className="mt-2 text-center text-sm text-[#c6bfdf]">$12/month/dev billed annually. Save 20%.</p>
            </div>

            {/* Enterprise */}
            <div className="flex flex-col rounded-2xl border border-[#2c2353] bg-[#1c1538] p-6">
              <h2 className="text-[22px] font-bold text-[#f2effb]">Enterprise</h2>
              <div className="mt-4 flex h-[40px] items-center text-[28px] font-extrabold leading-none text-[#f2effb]">
                Contact us
              </div>
              <p className="mt-3 text-[14px] text-[#a99fc7]">
                For organizations that need centrally managed or air-gapped deployments.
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

        <section aria-labelledby="open-source" className="px-6 pb-10">
          <div className="mx-auto max-w-[1040px]">
            <h2 id="open-source" className="text-[24px] font-bold text-am-ink">What’s open source? What does Pro support?</h2>
            <p className="mt-3 leading-relaxed text-[#c6bfdf]">
              The <a className={accent} href="https://github.com/getappmap/skills/blob/main/LICENSE">AppMap skills are MIT licensed</a>.
              You can use those skills for free, including at work. Each open-source component keeps its own license.
              The personal-use limit applies to AppMap’s proprietary Community software.
            </p>
            <p className="mt-3 leading-relaxed text-[#c6bfdf]">
              A Pro subscription helps fund AppMap development and gives you priority technical support
              for recording, Gold Traces and pull request reviews. For self-service help, start with the{" "}
              <a className={accent} href="/docs/get-started-with-appmap/">getting started guide</a>.
            </p>
          </div>
        </section>

        <section aria-labelledby="account-subscriptions" className="px-6 pb-14">
          <div className="mx-auto max-w-[1120px] rounded-2xl border border-am-line bg-am-bg2 p-6 sm:p-8">
            <h2 id="account-subscriptions" className="text-[22px] font-bold text-am-ink">
              Already have an account?
            </h2>
            <p className="mt-3 max-w-[760px] text-[15px] leading-relaxed text-am-muted">
              Sign in to create your API key or manage billing. If your organization already pays for AppMap, check with your administrator before buying another seat.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <a href="https://getappmap.com/api_keys/new" className="font-semibold text-am-ink underline underline-offset-4">
                Create an API key
              </a>
              <a href="https://getappmap.com/" className="font-semibold text-am-ink underline underline-offset-4">Manage billing</a>
              <a href="mailto:support@appmap.io?subject=AppMap%20team%20setup" className="font-semibold text-am-ink underline underline-offset-4">
                Get help setting up Teams
              </a>
            </div>
          </div>
        </section>



        <section className="border-t border-[#2c2353] bg-[#16112b] px-6 py-20">
          <div className="mx-auto max-w-[1040px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.8px] text-[#f2effb] sm:text-[34px]">
              Pricing questions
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
              Planning an Enterprise deployment?
            </h2>
            <p className="mt-3 max-w-[780px] text-[15.5px] leading-[1.65] text-[#a99fc7]">
              Start with the architecture and security details, then contact AppMap to confirm the
              covered developer count and deployment scope.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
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
