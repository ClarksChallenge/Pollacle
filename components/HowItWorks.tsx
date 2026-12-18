const steps = [
  {
    title: "Build Your Profile",
    body: "Answer a few questions at a time. Each answer is saved to your private profile, so you are never asked the same question twice.",
  },
  {
    title: "Take Surveys That Fit",
    body: "Surveys use the answers you have already given, so you are matched up front instead of screened out after 15 minutes.",
  },
  {
    title: "Earn and Stay Current",
    body: "Get rewarded for the information you share. Every few months, confirm your answers are still right instead of starting over.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="max-w-6xl mx-auto px-8 py-20">
      <h2 className="text-4xl font-bold text-center text-purple-700">
        How it works
      </h2>

      <div className="grid md:grid-cols-3 gap-8 mt-14">
        {steps.map((step, i) => (
          <div key={step.title} className="bg-white rounded-2xl shadow-md p-8">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-700 text-lg font-bold text-white"
            >
              {i + 1}
            </span>

            <h3 className="mt-4 text-2xl font-bold text-purple-700">
              {step.title}
            </h3>

            <p className="mt-3 text-gray-600">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
