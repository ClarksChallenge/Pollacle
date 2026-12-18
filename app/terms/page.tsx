import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms for using the Pollacle Poll Earn survey rewards platform.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-4xl px-8 py-16">
        <h1 className="text-5xl font-bold text-purple-700">Terms of Service</h1>

        <p className="mt-3 text-sm text-gray-600">Effective: December 18, 2026</p>

        <p className="mt-8 text-gray-700 leading-8">
          By using Pollacle, you agree to use the platform responsibly,
          comply with applicable laws, and provide accurate information when
          creating a profile or participating in surveys.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Platform Description
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          Pollacle is a survey rewards platform that lets users answer questions
          once, maintain a reusable profile, receive matching survey
          opportunities, and earn rewards for participating or keeping profile
          information current.
        </p>

        <p className="mt-4 text-gray-700 leading-8">
          Pollacle may operate as an intermediate platform for survey providers,
          researchers, brands, agencies, and users. Features, survey
          availability, and reward programs may be added, modified, suspended,
          or discontinued.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Eligibility and Accounts
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          You must provide accurate account and profile information and keep it
          up to date. You may need to meet age, location, identity, or other
          eligibility requirements for a survey or reward. You are responsible
          for maintaining the security of your account and for activity
          performed through it.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Surveys and Rewards
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          Survey invitations, qualification criteria, reward amounts, quotas,
          completion requirements, and payout methods are determined by
          Pollacle or its partners and may change or end at any time.
        </p>

        <p className="mt-4 text-gray-700 leading-8">
          Reward offers are not guaranteed. A reward may be delayed, denied,
          reversed, or withheld where required verification is incomplete,
          fraudulent or manipulated activity is suspected, a survey is not
          completed as required, a provider rejects invalid participation, or
          applicable law requires it.
        </p>

        <p className="mt-4 text-gray-700 leading-8">
          Pollacle may set minimum payout thresholds, taxes, identity
          verification requirements, payment-provider terms, expiration periods,
          or account restrictions. Any applicable cash value or tax
          reporting obligation remains subject to law and will be communicated
          where required.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Third-Party Services
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          Pollacle may use third-party services for hosting, authentication,
          advertising, communications, security, analytics, and other
          platform functions. Third-party services may have their own terms,
          policies, eligibility requirements, and limitations.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Profile Information and Consent
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          You remain responsible for the accuracy of profile answers and must
          not impersonate another person or provide false or manipulated
          information. You may update or remove answers where the platform
          provides the ability to do so.
        </p>

        <p className="mt-4 text-gray-700 leading-8">
          By using matching and survey features, you authorize Pollacle to use
          and share relevant profile data, survey responses, participation
          records, and reward eligibility information with approved partners
          for survey delivery, research, eligibility checks, reporting,
          compliance, security, and reward fulfillment, subject to these Terms,
          the Privacy Policy, and applicable law.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Platform Changes
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          Pollacle is evolving and may introduce, modify, suspend, or
          discontinue features, support opportunities, partnerships, or other
          aspects of the platform as the service develops.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Prohibited Use
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          You may not use Pollacle to engage in fraud, impersonation,
          harassment, unlawful activity, distribution of malicious software,
          abuse of platform functionality, or activity intended to manipulate
          survey eligibility, responses, completion records, or rewards.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          User Responsibility
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          Users are responsible for deciding whether to answer questions or
          participate in surveys. Pollacle does not guarantee that every
          survey, partner, research conclusion, or research opportunity is
          error-free or suitable for a particular purpose.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Limitation of Expectations
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          Pollacle is provided as a developing platform. While we work to
          maintain a reliable and secure service, we do not guarantee that
          the platform will always be available, uninterrupted, error-free,
          or suitable for every particular purpose.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Changes to These Terms
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          Pollacle may update these Terms as the platform, its features,
          partnerships, or applicable requirements change. Updated Terms will
          be posted on this page. Continued use of the platform after changes
          are posted constitutes acceptance of the updated Terms to the extent
          permitted by applicable law.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-gray-900">
          Contact Us
        </h2>

        <p className="mt-4 text-gray-700 leading-8">
          Questions about these Terms can be directed to{" "}
          <a
            href="mailto:support@pollacle.com"
            className="text-purple-700 underline hover:text-purple-900"
          >
            support@pollacle.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
