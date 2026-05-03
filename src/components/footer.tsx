import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-zinc-500 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-cyan-400/30 bg-cyan-400/5 text-xs font-bold text-cyan-300">
            N
          </span>
          <span className="text-zinc-300">
            Neon<span className="text-fuchsia-400">.</span>Stack
          </span>
          <span className="ml-2 text-zinc-600">© {new Date().getFullYear()}</span>
        </div>

        <nav className="flex items-center gap-6">
          <Link href="#features" className="hover:text-zinc-200">
            Features
          </Link>
          <Link href="#showcase" className="hover:text-zinc-200">
            Showcase
          </Link>
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-200"
          >
            Next.js
          </a>
          <a
            href="https://www.framer.com/motion/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-200"
          >
            Framer Motion
          </a>
        </nav>
      </div>
    </footer>
  );
}
