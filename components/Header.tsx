import { company, nav } from "@/data/site";

/* The mark is two strapped bales, one on top of the other. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" fill="#f5b800" />
        <rect x="6" y="6" width="20" height="8" fill="#15201d" />
        <rect x="6" y="18" width="20" height="8" fill="#15201d" />
        <rect x="12" y="6" width="2" height="20" fill="#f5b800" />
        <rect x="18" y="6" width="2" height="20" fill="#f5b800" />
      </svg>
      <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-wide">
        Brackwell
        <span className="sr-only"> Recycling</span>
      </span>
    </a>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.9375rem] font-medium lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="py-2 underline-offset-8 hover:underline">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href={company.phoneHref} className="hidden font-mono text-sm font-medium sm:block">
            {company.phone}
          </a>
          <a href="#pickup" className="btn btn-primary min-h-11! px-4! text-sm">
            Request a pickup
          </a>
        </div>
      </div>
      {/* Below the desktop breakpoint the links sit in their own row and scroll sideways. */}
      <nav aria-label="Main" className="wrap flex gap-6 overflow-x-auto pb-2.5 text-sm font-medium whitespace-nowrap lg:hidden">
        {nav.map((item) => (
          <a key={item.href} href={item.href} className="py-1 underline-offset-8 hover:underline">
            {item.label}
          </a>
        ))}
      </nav>
      <div className="stripe" aria-hidden="true" />
    </header>
  );
}
