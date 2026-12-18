import Link from "next/link";

const groups = [
  {
    name: "Researchers",
    note: "Reach people whose answers are already collected and current.",
  },
  {
    name: "Brands",
    note: "Skip long screeners and get the audience you actually need.",
  },
  {
    name: "Agencies",
    note: "Get fresher data without fielding a new survey every time.",
  },
  {
    name: "Survey Providers",
    note: "Access profile data as a service instead of re-asking the same questions.",
  },
];

export default function TrustedBy() {
  return (
    <section id="businesses" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-8 text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-gray-500">
          Built for
        </p>

        <h2 className="mt-3 text-4xl font-bold text-purple-700">
          Better Data for Companies That Need It
        </h2>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {groups.map((group) => (
            <div
              key={group.name}
              className="rounded-xl bg-purple-50 p-6 shadow-sm"
            >
              <h3 className="font-semibold text-gray-900">{group.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{group.note}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
