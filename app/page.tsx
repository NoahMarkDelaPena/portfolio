import Image from "next/image";
import type { ReactNode } from "react";
import {
  FigureBoards,
  FigureDesk,
  FigureField,
  FigureLayers,
  FigurePgView,
  FigureSignal,
  FigureTabi,
} from "@/components/figures";
import {
  capabilities,
  designs,
  experience,
  facts,
  site,
  work,
  type Entry,
} from "@/content";

const nav = [
  { label: "Experience", href: "#experience", always: true },
  { label: "Work", href: "#work", always: true },
  { label: "Design", href: "#design", always: false },
  { label: "About", href: "#about", always: true },
  { label: "Contact", href: "#contact", always: true },
];

const n2 = (i: number) => String(i + 1).padStart(2, "0");

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-6 md:px-10">{children}</div>
  );
}

function SectionLabel({
  index,
  title,
  count,
}: {
  index: string;
  title: string;
  count?: string;
}) {
  return (
    <div className="flex items-baseline gap-4 border-b border-[var(--rule)] py-4">
      <span className="font-mono text-[11px] tabular-nums text-[var(--faint)]">
        {index}
      </span>
      <h2 className="text-[13px] font-medium tracking-tight">{title}</h2>
      {count ? (
        <span className="font-mono text-[11px] text-[var(--faint)]">
          {count}
        </span>
      ) : null}
    </div>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-[var(--rule)] px-2.5 py-[3px] font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
      {children}
    </span>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="13"
      height="13"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.8M11.5 4.5V10.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Frame an image the way the figures are framed: one hairline, nothing else. */
function Plate({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--rule)] bg-[var(--raised)]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 520px"
        className="object-cover object-top"
      />
    </div>
  );
}

/** The same frame a screenshot gets, holding a drawn figure instead. */
function MarkPlate({ mark }: { mark: NonNullable<Entry["mark"]> }) {
  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center border border-[var(--rule)] bg-[var(--raised)] px-6">
      <div className="w-full max-w-[360px]">
        {mark === "tabi" ? <FigureTabi /> : <FigurePgView />}
      </div>
    </div>
  );
}

function WorkRow({ entry, index }: { entry: Entry; index: number }) {
  // The title points at the live site when one is up, otherwise at the source.
  const primary = entry.href ?? entry.repo;
  // Only list the repo separately when the title is already pointing elsewhere.
  const extraRepo = entry.href && entry.repo ? entry.repo : null;

  return (
    <div className="group border-b border-[var(--rule)] py-7">
      <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 md:grid-cols-[2.5rem_1fr_auto] md:gap-x-8">
        <span className="font-mono text-[11px] tabular-nums leading-7 text-[var(--faint)]">
          {n2(index)}
        </span>

        <div className="min-w-0">
          <h3 className="text-xl tracking-[-0.02em] md:text-2xl">
            {primary ? (
              <a
                href={primary}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                  {entry.name}
                </span>
                <Arrow />
              </a>
            ) : (
              entry.name
            )}
          </h3>

          <p className="mt-2 max-w-[58ch] text-[15px] leading-relaxed text-[var(--muted)]">
            {entry.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {entry.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>

          {entry.team || extraRepo ? (
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] text-[var(--faint)]">
              {entry.team ? <span>with {entry.team.join(", ")}</span> : null}
              {extraRepo ? (
                <a
                  href={extraRepo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)] focus-visible:text-[var(--ink)]"
                >
                  Source
                  <Arrow />
                </a>
              ) : null}
            </div>
          ) : null}

          {entry.image || entry.mark ? (
            <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-within:grid-rows-[1fr]">
              <div className="overflow-hidden">
                <div className="pt-5 md:max-w-[520px]">
                  {entry.image ? (
                    <Plate src={entry.image} alt={`${entry.name} screenshot`} />
                  ) : entry.mark ? (
                    <MarkPlate mark={entry.mark} />
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <span className="hidden font-mono text-[11px] tabular-nums leading-7 text-[var(--faint)] md:block">
          {entry.year}
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--rule)] bg-[var(--paper)]/85 backdrop-blur-md">
        <Shell>
          <div className="flex h-14 items-center justify-between gap-4">
            <a href="#top" className="flex shrink-0 items-baseline gap-2">
              <span className="text-[13px] font-medium tracking-tight">
                noah mark
              </span>
              <span className="hidden font-mono text-[10px] text-[var(--faint)] sm:inline">
                v2026
              </span>
            </a>
            <nav className="flex items-center gap-4 md:gap-7">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-[12px] text-[var(--muted)] transition-colors hover:text-[var(--ink)] ${
                    item.always ? "" : "hidden sm:inline"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </Shell>
      </header>

      <main id="top">
        {/* -------------------------------------------------- hero ------- */}
        <section className="border-b border-[var(--rule)]">
          <Shell>
            <div className="grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
              <div>
                <p className="flex items-start gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  <span className="mt-[0.45em] inline-block size-1.5 shrink-0 rounded-full bg-[var(--ink)]" />
                  {site.role} — {site.employer}
                </p>

                <h1 className="mt-6 text-[clamp(2.4rem,6.2vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
                  Software that{" "}
                  <span className="font-serif font-normal italic tracking-[-0.01em]">
                    holds its line
                  </span>
                  .
                </h1>

                <p className="mt-6 max-w-[54ch] text-[16px] leading-relaxed text-[var(--muted)]">
                  {site.intro}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 text-[13px] text-[var(--paper)] transition-opacity hover:opacity-85"
                  >
                    See the work
                  </a>
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 border border-[var(--rule)] px-4 py-2.5 text-[13px] transition-colors hover:border-[var(--ink)]"
                  >
                    Résumé <Arrow />
                  </a>
                </div>
              </div>

              <FigureLayers className="mx-auto max-w-[380px] lg:max-w-none" />
            </div>
          </Shell>
        </section>

        {/* -------------------------------------------- experience ------- */}
        <section id="experience" className="scroll-mt-14">
          <Shell>
            <SectionLabel
              index="01"
              title="Experience"
              count={`${experience.length} roles`}
            />
            <ol>
              {experience.map((role) => (
                <li
                  key={role.org + role.period}
                  className="border-b border-[var(--rule)] py-8"
                >
                  <div className="grid gap-x-8 gap-y-3 md:grid-cols-[14rem_1fr]">
                    <div>
                      <p className="font-mono text-[11px] tabular-nums text-[var(--faint)]">
                        {role.period}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[var(--faint)]">
                        {role.mode}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-lg tracking-[-0.02em] md:text-xl">
                        {role.title}{" "}
                        <span className="text-[var(--muted)]">· {role.org}</span>
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {role.bullets.map((b) => (
                          <li
                            key={b}
                            className="relative max-w-[62ch] pl-4 text-[15px] leading-relaxed text-[var(--muted)] before:absolute before:left-0 before:top-[0.65em] before:size-1 before:rounded-full before:bg-[var(--faint)]"
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Shell>
        </section>

        {/* -------------------------------------------------- work ------- */}
        <section
          id="work"
          className="mt-20 scroll-mt-14 border-t border-[var(--rule)]"
        >
          <Shell>
            <SectionLabel
              index="02"
              title="Selected work"
              count={`${work.length} of ${work.length}`}
            />
            <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:gap-16">
              <div>
                {work.map((entry, i) => (
                  <WorkRow key={entry.name} entry={entry} index={i} />
                ))}
              </div>
              <aside className="hidden pt-10 lg:block">
                <div className="sticky top-24">
                  <FigureField />
                  <p className="mt-6 text-[13px] leading-relaxed text-[var(--muted)]">
                    Things I built outside the day job, newest first. Hover a row
                    to see it — the lending platforms I work on are not public.
                  </p>
                </div>
              </aside>
            </div>
          </Shell>
        </section>

        {/* ------------------------------------------- capabilities ------ */}
        <section className="mt-20 border-t border-[var(--rule)]">
          <Shell>
            <SectionLabel index="03" title="What I do" count="4" />
            <div className="grid sm:grid-cols-2">
              {capabilities.map((c, i) => (
                <div
                  key={c.title}
                  className="border-b border-[var(--rule)] py-8 pr-8 sm:odd:border-r sm:odd:pr-10 sm:even:pl-10"
                >
                  <span className="font-mono text-[11px] text-[var(--faint)]">
                    {n2(i)}
                  </span>
                  <h3 className="mt-3 text-lg tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-2 max-w-[42ch] text-[14px] leading-relaxed text-[var(--muted)]">
                    {c.body}
                  </p>
                </div>
              ))}
            </div>
          </Shell>
        </section>

        {/* ------------------------------------------------ design ------- */}
        <section id="design" className="mt-20 scroll-mt-14">
          <Shell>
            <SectionLabel
              index="04"
              title="Design files"
              count={`${designs.length}`}
            />
            <div className="grid gap-10 py-10 lg:grid-cols-[280px_1fr] lg:gap-16">
              <div className="order-2 lg:order-1">
                <FigureBoards className="max-w-[300px]" />
                <p className="mt-6 max-w-[38ch] text-[13px] leading-relaxed text-[var(--muted)]">
                  Earlier Figma work — product UI, redesigns and landing pages,
                  from before I moved into engineering full-time. Each one opens
                  in Figma.
                </p>
              </div>

              <div className="order-1 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:order-2">
                {designs.map((entry) => (
                  <a
                    key={entry.name}
                    href={entry.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group block"
                  >
                    {entry.image ? (
                      <div className="transition-opacity duration-300 group-hover:opacity-80">
                        <Plate src={entry.image} alt={`${entry.name} design`} />
                      </div>
                    ) : null}
                    <h3 className="mt-3 flex items-center gap-2 text-[15px] tracking-[-0.01em]">
                      {entry.name}
                      <Arrow />
                      <span className="ml-auto font-mono text-[11px] text-[var(--faint)]">
                        {entry.year}
                      </span>
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                      {entry.summary}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </Shell>
        </section>

        {/* ------------------------------------------------- about ------- */}
        <section
          id="about"
          className="mt-10 scroll-mt-14 border-t border-[var(--rule)]"
        >
          <Shell>
            <SectionLabel index="05" title="About" />
            <div className="grid items-center gap-10 py-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
              <div>
                <h3 className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.03em]">
                  {site.name} —{" "}
                  <span className="font-serif font-normal italic text-[var(--muted)]">
                    {site.tagline}
                  </span>
                </h3>
                <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[var(--muted)]">
                  {site.about.map((p) => (
                    <p key={p} className="max-w-[58ch]">
                      {p}
                    </p>
                  ))}
                </div>
                <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 font-mono text-[12px]">
                  {facts.map((f) => (
                    <div key={f.label} className="contents">
                      <dt className="text-[var(--faint)]">{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <FigureDesk className="mx-auto max-w-[360px] lg:max-w-none" />
            </div>
          </Shell>
        </section>

        {/* ----------------------------------------------- contact ------- */}
        <section
          id="contact"
          className="mt-10 scroll-mt-14 border-t border-[var(--rule)]"
        >
          <Shell>
            <SectionLabel index="06" title="Contact" />
            <div className="grid items-center gap-10 py-16 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
              <div>
                <p className="max-w-[40ch] text-[clamp(1.5rem,3.2vw,2.1rem)] font-medium leading-[1.15] tracking-[-0.03em]">
                  Got something that needs building?{" "}
                  <span className="font-serif font-normal italic text-[var(--muted)]">
                    Say hello.
                  </span>
                </p>

                <div className="mt-8 flex flex-col items-start gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="group inline-flex items-center gap-2 border-b border-[var(--rule)] pb-1 text-[clamp(1rem,2.4vw,1.4rem)] transition-colors hover:border-[var(--ink)]"
                  >
                    {site.email}
                    <Arrow />
                  </a>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-2 border-b border-transparent pb-1 font-mono text-[13px] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  >
                    {site.phone}
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
                  {site.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center gap-1.5 font-mono text-[12px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                    >
                      {s.label}
                      <Arrow />
                    </a>
                  ))}
                </div>
              </div>
              <FigureSignal className="mx-auto max-w-[320px] lg:max-w-none" />
            </div>
          </Shell>
        </section>
      </main>

      <footer className="border-t border-[var(--rule)]">
        <Shell>
          <div className="py-6 font-mono text-[11px] text-[var(--faint)]">
            © {new Date().getFullYear()} {site.name}
          </div>
        </Shell>
      </footer>
    </>
  );
}
