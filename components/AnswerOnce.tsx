const stages = [
  {
    label: "Launching first",
    title: "Answer Once",
    body: "Questions arrive a few at a time. Every answer is stored in your profile and reused, so repeat questions disappear.",
  },
  {
    label: "Next",
    title: "Skip the Screen-Outs",
    body: "Your saved answers are checked before a survey starts, so you only see surveys you can actually finish and qualify for.",
  },
  {
    label: "The goal",
    title: "Confirm, Don't Re-Survey",
    body: "Every 3 to 4 months, review your answers and tap to confirm what is still true. Companies pay for access to current profiles, and you are rewarded for keeping yours up to date.",
  },
];

export default function AnswerOnce() {
  return (
    <section id="profile" className="bg-purple-50 py-20">
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center text-purple-700">
          Answer Once. Earn Again and Again.
        </h2>

        <p className="mt-6 max-w-3xl mx-auto text-center text-lg text-gray-600 leading-8">
          Traditional survey sites ask the same questions over and over.
          Pollacle builds one profile that grows over time, and eventually you
          will not need to take surveys at all.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {stages.map((stage) => (
            <div
              key={stage.title}
              className="bg-white rounded-2xl shadow-md p-8"
            >
              <p className="text-sm font-semibold tracking-widest uppercase text-gray-500">
                {stage.label}
              </p>

              <h3 className="mt-3 text-2xl font-bold text-purple-700">
                {stage.title}
              </h3>

              <p className="mt-3 text-gray-600">{stage.body}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-gray-600">
          You stay in control: you choose which answers you share, and you can
          update or remove them at any time.
        </p>
      </div>
    </section>
  );
}
