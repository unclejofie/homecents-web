export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl border border-line p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-ink mb-8">Privacy Policy</h1>

        <div className="max-w-none text-slate-600">
          <p className="mb-4">
            <strong>Last updated:</strong> December 2026
          </p>

          <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Information We Collect</h2>
          <p className="mb-4">
            Home Cents collects the following information to provide our budgeting service:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Email address and display name (for account creation and sign-in), including the name and email Apple shares with us if you use Sign in with Apple</li>
            <li>Budget data you enter (income, expenses, categories)</li>
            <li>Household membership information</li>
            <li>Receipt photos you choose to scan, taken with your camera or selected from your photo library</li>
            <li>Subscription and purchase status, and an anonymous account identifier used to manage your subscription</li>
          </ul>
          <p className="mb-4">
            Home Cents only accesses your camera or photo library when you choose to scan a receipt. We do not use advertising or third-party analytics tools, and we do not track you across other apps or websites.
          </p>

          <h2 className="text-xl font-semibold text-ink mt-8 mb-4">How We Use Your Information</h2>
          <p className="mb-4">
            We use your information to:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Provide and maintain the Home Cents service</li>
            <li>Sync your data across devices (Basic and Premium plans)</li>
            <li>Enable household sharing features (Premium plan)</li>
            <li>Read your receipts with AI and suggest expense categories (see &ldquo;Service Providers&rdquo; below)</li>
            <li>Manage your Basic or Premium subscription</li>
            <li>Send password reset emails when requested</li>
          </ul>

          <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Data Security</h2>
          <p className="mb-4">
            Your data is encrypted in transit and at rest. We use Supabase, a secure cloud platform, to store your information. We implement appropriate security measures to protect against unauthorized access.
          </p>

          <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Service Providers</h2>
          <p className="mb-4">
            We use a small number of service providers to run Home Cents. They process data only to provide their service to us:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Supabase</strong> stores your account and budget data and runs our backend.</li>
            <li><strong>Anthropic</strong> provides the AI that reads receipts. When you scan a receipt, the image is sent through our secure backend to Anthropic for processing and the extracted items are returned to the app. We do not keep the receipt image after it has been processed.</li>
            <li><strong>Apple</strong> provides Sign in with Apple and processes App Store payments. We never see your payment card details.</li>
            <li><strong>RevenueCat</strong> helps us manage subscriptions and confirm which plan you have.</li>
            <li><strong>Resend</strong> delivers household invitation emails, if you invite a family member.</li>
          </ul>

          <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Data Sharing</h2>
          <p className="mb-4">
            We do not sell, trade, or otherwise transfer your personal information to third parties. Your financial data is never shared with advertisers or data brokers.
          </p>
          <p className="mb-4">
            Within your household, members you invite will be able to see shared budget data. You control who has access to your household.
          </p>

          <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Data Retention</h2>
          <p className="mb-4">
            We retain your data for as long as your account is active. You can delete your account at any time from the Settings screen in the app. When you do, we will delete your personal data within 30 days.
          </p>

          <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Your Rights</h2>
          <p className="mb-4">
            You have the right to:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Access your personal data</li>
            <li>Request correction of your data</li>
            <li>Request deletion of your account</li>
            <li>Export your data</li>
          </ul>

          <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Contact Us</h2>
          <p className="mb-4">
            If you have questions about this Privacy Policy, please contact us at:
          </p>
          <p className="mb-4">
            <a href="mailto:support@homecentsbudget.app" className="text-brand underline">
              support@homecentsbudget.app
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
