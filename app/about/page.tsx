import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Pollacle is a pre-launch survey rewards platform. Answer each question once, earn on surveys, and keep your profile current. Learn what we are building and why.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto px-8 py-16">

        <h1 className="text-5xl font-bold text-purple-700">
          About Pollacle
        </h1>

        <p className="mt-8 text-lg text-gray-700 leading-8">
          Pollacle is a survey rewards platform built around a simple idea:
          you should only have to answer a question once. Your answers are
          saved to a private profile and reused, so you are not asked the same
          questions again on every survey.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-8">
          Over time, we want to replace long, repetitive surveys with a quick
          check-in. Every few months you confirm that your answers are still
          correct, and companies that need that information pay for access to
          it through a service, with you rewarded for keeping your profile
          current.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-8">
          Your data stays under your control. You decide what to share, and you
          can update or remove your answers whenever you want.
        </p>

        <div className="mt-10 bg-purple-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-purple-700">Our Mission</h2>
          <p className="mt-4 text-gray-700 leading-7">
            We believe people should be respected for their time and paid fairly
            for their information. Pollacle is building a transparent,
            consent-based way for people and the companies that need their
            input to connect.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/newsletter"
            className="rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
          >
            Join the Waitlist
          </Link>
          <Link
            href="/#how"
            className="rounded-xl border border-purple-700 px-6 py-3 font-semibold text-purple-700 transition hover:bg-purple-50"
          >
            How It Works
          </Link>
        </div>

      </div>
    </main>
  );
}
