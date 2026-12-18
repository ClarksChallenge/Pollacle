import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_675px] gap-12 items-center">
      {/* Left Content */}
      <div>
        <h1 className="text-6xl md:text-7xl font-extrabold text-purple-700">
          Pollacle
        </h1>

        <h2 className="mt-4 text-2xl text-gray-700">Poll Earn.</h2>

        <p className="mt-6 text-lg text-gray-700 leading-8">
          Pollacle is launching soon: a survey rewards platform where you
          answer each question once. Your answers are saved to your private
          profile, so you never have to repeat yourself across surveys.
        </p>

        <div className="mt-8 flex gap-4 flex-wrap">
          <Link
            href="/newsletter"
            className="bg-purple-700 text-white px-6 py-3 rounded-xl hover:bg-purple-800 transition font-semibold"
          >
            Join the Waitlist
          </Link>

          <Link
            href="/#how"
            className="border border-purple-700 text-purple-700 px-6 py-3 rounded-xl hover:bg-purple-50 transition font-semibold"
          >
            How It Works
          </Link>
        </div>

      </div>

      {/* Mascot */}
      <div className="flex justify-center">
        <Image
          src="/pollacle.png"
          alt="Pollacle purple octopus mascot"
          width={675}
          height={675}
          className="w-full max-w-[450px] xl:max-w-[675px]"
          priority
        />
      </div>
    </section>
  );
}
