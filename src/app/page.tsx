import { Shell } from "@/components/layout/Shell";
import { FlaskConical, ArrowRight } from "lucide-react";
import Link from "next/link";

type Experiment = {
  id: string;
  title: string;
  description: string;
  href: string;
  date: string;
};

const EXPERIMENTS: Experiment[] = [
  // Placeholder for future experiments
  // {
  //   id: "sample",
  //   title: "Sample Experiment",
  //   description: "This is a placeholder for a future experiment.",
  //   href: "/experiments/sample",
  //   date: "2024-01-01"
  // }
];

export default function Home() {
  return (
    <Shell>
      <div className="space-y-12">
        <section className="relative overflow-hidden rounded-3xl bg-neutral-900 px-6 py-24 sm:px-12 sm:py-32 ring-1 ring-neutral-800">
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl bg-gradient-to-br from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
              Welcome to the Lab
            </h1>
            <p className="mt-6 text-lg leading-8 text-neutral-400">
              A digital playground for experimenting with new technologies, UI
              patterns, and weird ideas. Break things, learn fast, and build
              better.
            </p>
          </div>
          {/* Decorative background effects */}
          <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 opacity-20 blur-[100px] bg-purple-500/30" />
        </section>

        <section>
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">
              Latest Experiments
            </h2>
            <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-neutral-400 ring-1 ring-neutral-800">
              {EXPERIMENTS.length || 0} Experiments
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERIMENTS.length > 0 ? (
              EXPERIMENTS.map((exp) => (
                <Link
                  key={exp.id}
                  href={exp.href}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-neutral-900 p-6 ring-1 ring-neutral-800 transition-all hover:bg-neutral-800 hover:ring-neutral-700"
                >
                  <div>
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-950 ring-1 ring-neutral-800 group-hover:bg-neutral-900">
                      <FlaskConical className="h-5 w-5 text-purple-500 transition-colors group-hover:text-purple-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-400">
                      {exp.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-neutral-500 group-hover:text-neutral-300">
                    <span className="text-xs">{exp.date}</span>
                    <span className="flex-1" />
                    Explore{" "}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-800 bg-neutral-900/50 py-24 text-center">
                <div className="mb-4 rounded-full bg-neutral-900 p-4 ring-1 ring-neutral-800">
                  <FlaskConical className="h-8 w-8 text-neutral-500" />
                </div>
                <h3 className="text-lg font-medium text-white">
                  No experiments yet
                </h3>
                <p className="mt-1 text-sm text-neutral-500 max-w-sm">
                  The laboratory is empty. Start adding new experiments to
                  populate this space.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </Shell>
  );
}
