import Link from "next/link";
import AppStoreLink from "@/components/AppStoreLink";

const plans = [
  {
    name: "Free",
    price: "$0",
    detail: "Local budgeting on one device, 5 receipt scans (lifetime)",
    tint: "bg-sky-soft",
  },
  {
    name: "Basic",
    price: "$0.99/mo",
    detail: "Cloud sync, multi-device access, 5 receipt scans per month",
    tint: "bg-mint-soft",
  },
  {
    name: "Premium",
    price: "$5.99/mo",
    detail: "Family sharing, unlimited receipt scans, invite household members",
    tint: "bg-lavender-soft",
  },
];

const features = [
  {
    title: "Track Income",
    text: "Log your income sources and see exactly how much you have to budget each month.",
    tint: "bg-mint-soft",
    icon: (
      <path d="M12 6v12m-3-2.8c.6.9 1.6 1.4 3 1.4 1.7 0 3-.8 3-2.1 0-3-6-1.6-6-4.4 0-1.2 1.2-2.1 3-2.1 1.2 0 2.2.5 2.8 1.3M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
  {
    title: "Budget Categories",
    text: "Create custom categories and subcategories. Set budgets and track spending in real-time.",
    tint: "bg-sky-soft",
    icon: (
      <path d="M4 6a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm9 0a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2V6zM4 15a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2H6a2 2 0 01-2-2v-3zm9 0a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2v-3z" />
    ),
  },
  {
    title: "Family Sharing",
    text: "Premium members can invite family to a shared household budget that stays in sync.",
    tint: "bg-lavender-soft",
    icon: (
      <path d="M17 20h5v-2a3 3 0 00-5.4-1.8M17 20H7m10 0v-2c0-.7-.1-1.4-.4-1.8M7 20H2v-2a3 3 0 015.4-1.8M7 20v-2c0-.7.1-1.4.4-1.8m0 0a5 5 0 019.2 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    ),
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-sky-soft to-canvas">
        <div className="max-w-4xl mx-auto px-4 pt-20 pb-24 text-center">
          <span className="inline-block rounded-full bg-mint-soft px-4 py-1.5 text-sm font-medium text-brand">
            Made for busy families
          </span>
          <h1 className="mt-6 text-5xl font-bold tracking-tight text-ink sm:text-6xl">
            Family budgeting,
            <br />
            made simple.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Track your spending, set budgets for every category, and share your finances
            with your household. Available on iPhone and iPad.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <AppStoreLink />
            <a
              href="#features"
              className="rounded-full px-6 py-3.5 font-semibold text-brand transition hover:bg-white"
            >
              See what it does
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 pb-20">
        {/* Features */}
        <section id="features" className="grid gap-6 md:grid-cols-3 -mt-8 mb-20">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-3xl border border-line bg-white p-7 shadow-sm"
            >
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${f.tint}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-brand"
                  aria-hidden="true"
                >
                  {f.icon}
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-ink">{f.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{f.text}</p>
            </div>
          ))}
        </section>

        {/* Plans */}
        <section className="mb-20">
          <h2 className="mb-2 text-center text-3xl font-bold text-ink">Plans</h2>
          <p className="mb-10 text-center text-slate-600">
            Start free. Upgrade when your family is ready.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="overflow-hidden rounded-3xl border border-line bg-white text-center shadow-sm"
              >
                <div className={`${plan.tint} px-5 py-6`}>
                  <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
                  <p className="mt-1 text-3xl font-bold text-brand">{plan.price}</p>
                </div>
                <p className="px-5 py-5 text-sm leading-relaxed text-slate-600">
                  {plan.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Annual plans available in the app. Subscriptions are managed through your Apple ID.
          </p>
        </section>

        {/* Get the app */}
        <section className="mb-16 rounded-3xl bg-gradient-to-br from-mint-soft to-sky-soft p-10 text-center">
          <h2 className="mb-3 text-3xl font-bold text-ink">Get the App</h2>
          <p className="mb-8 text-slate-600">
            Download Home Cents on the App Store and start budgeting smarter today.
          </p>
          <AppStoreLink showPendingNote />
        </section>

        {/* Help */}
        <section className="text-center">
          <h2 className="mb-4 text-xl font-semibold text-ink">Need Help?</h2>
          <div className="flex justify-center gap-6">
            <Link
              href="/reset-password"
              className="text-brand underline underline-offset-4 hover:text-ink"
            >
              Reset Your Password
            </Link>
            <Link
              href="/support"
              className="text-brand underline underline-offset-4 hover:text-ink"
            >
              Contact Support
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
