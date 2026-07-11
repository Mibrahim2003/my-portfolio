import { PROJECTS } from './projects';

/**
 * Surface layer — the 10-second professional content (vision.md).
 * Plain semantic HTML below the scene: crawlable, screen-reader-first.
 */
export default function Surface() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-2xl font-bold">Ibrahim</h1>
      <p className="mt-1 text-white/70">
        AI student building things in Peshawar.
      </p>

      <section className="mt-10" aria-label="Projects">
        <h2 className="font-mono text-lg font-semibold">Projects</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <li
              key={p.name}
              className="border-2 border-white/20 bg-white/5 p-4 hover:border-white/40"
            >
              <div className="flex items-center gap-3">
                <span
                  className="pixelated inline-block h-8 w-8 shrink-0"
                  style={{ background: p.iconColor }}
                  aria-hidden="true"
                />
                <h3 className="font-mono font-bold">{p.name}</h3>
              </div>
              <p className="mt-2 text-sm text-white/80">{p.oneLiner}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {p.stack.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/25 px-1.5 py-0.5 font-mono text-[11px] text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-3 font-mono text-sm">
                {p.links.github && (
                  <a className="underline hover:text-amber-300" href={p.links.github}>
                    GitHub
                  </a>
                )}
                {p.links.live && (
                  <a className="underline hover:text-amber-300" href={p.links.live}>
                    Live
                  </a>
                )}
                {p.links.paper && (
                  <a className="underline hover:text-amber-300" href={p.links.paper}>
                    Paper
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-12 flex gap-4 font-mono text-sm text-white/50">
        <a className="underline hover:text-white" href="https://github.com/">
          GitHub
        </a>
        <a className="underline hover:text-white" href="https://linkedin.com/">
          LinkedIn
        </a>
        <a className="underline hover:text-white" href="mailto:mj0000pppp@gmail.com">
          Email
        </a>
      </footer>
    </main>
  );
}
