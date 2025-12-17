import Link from "next/link";
import { Beaker } from "lucide-react";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-purple-500/30">
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="rounded-lg bg-neutral-900 p-2 ring-1 ring-neutral-800 transition-colors group-hover:bg-neutral-800 group-hover:ring-neutral-700">
              <Beaker className="h-5 w-5 text-purple-500 transition-colors group-hover:text-purple-400" />
            </div>
            <span className="text-lg font-bold tracking-tight text-neutral-100">
              Tomokichi Laboratory
            </span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100"
            >
              Dashboard
            </Link>
            <a
              href="https://github.com/tomoki013"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 transition-colors hover:text-neutral-100"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
