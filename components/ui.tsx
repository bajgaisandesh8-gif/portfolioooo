// Shared building blocks. No "use client": usable from server and client components alike.
import { credit, showPending } from "@/lib/site";

export const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

export function SectionHeader({ index, label, title, intro, aside }: {
  index: string; label: string; title: string; intro?: string; aside?: React.ReactNode;
}) {
  return (
    <div data-reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="label text-faint"><span className="text-accent-ink">{index}</span> / {label}</p>
        <h2 className="mt-3 font-display text-[clamp(1.9rem,4.5vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{title}</h2>
        {intro && <p className="mt-4 text-[15px] leading-7 text-mist">{intro}</p>}
      </div>
      {aside}
    </div>
  );
}

export function Section({ id, index, label, title, intro, aside, children, className = "" }: {
  id: string; index: string; label: string; title: string; intro?: string; aside?: React.ReactNode;
  children: React.ReactNode; className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-24 ${className}`}>
      <SectionHeader index={index} label={label} title={title} intro={intro} aside={aside} />
      {children}
    </section>
  );
}

/** Lists what still needs confirming. Rendered on local dev and Vercel previews only, never on the live site. */
export function Pending({ items, title = "To confirm before this goes live", className = "" }: {
  items?: string[]; title?: string; className?: string;
}) {
  if (!showPending || !items?.length) return null;
  return (
    <div className={`pending ${className}`} role="note">
      <p className="label text-award">Preview only · {title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-4 leading-6">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-5 py-8 text-sm text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Sandesh Bajgai · Itahari, Nepal</p>
        <div className="flex items-center gap-6">
          <a href="#top" className="link inline-flex min-h-11 items-center">Back to top ↑</a>
          {/* Studio credit: deliberately quiet. */}
          <a
            href={credit.url}
            target="_blank"
            rel="noopener"
            className="group label inline-flex min-h-11 items-center gap-1.5 text-faint transition-colors duration-200 hover:text-mist"
          >
            Powered by <span className="text-mist transition-colors duration-200 group-hover:text-accent-ink">{credit.label}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
