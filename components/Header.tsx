import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import { company } from "@/data/site";

/* The mark is two strapped bales, one on top of the other. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" fill="#f5b800" />
        <rect x="6" y="6" width="20" height="8" fill="#15201d" />
        <rect x="6" y="18" width="20" height="8" fill="#15201d" />
        <rect x="12" y="6" width="2" height="20" fill="#f5b800" />
        <rect x="18" y="6" width="2" height="20" fill="#f5b800" />
      </svg>
      <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-wide">
        Brackwell
        <span className="sr-only"> Recycling, home</span>
      </span>
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Logo />

        <NavLinks
          className="hidden items-center gap-6 text-[0.9375rem] font-medium lg:flex"
          linkClassName="py-2"
        />

        <div className="flex items-center gap-4">
          <a href={company.phoneHref} className="hidden tabular-nums text-sm font-medium xl:block">
            {company.phone}
          </a>
          <Link href="/pickup" className="btn btn-primary min-h-11! px-4! text-sm">
            Request a pickup
          </Link>
        </div>
      </div>
      {/* Below the desktop breakpoint the links sit in their own row and scroll sideways. */}
      <NavLinks
        className="wrap flex gap-6 overflow-x-auto pb-2.5 text-sm font-medium whitespace-nowrap lg:hidden"
        linkClassName="py-1"
      />
      <div className="stripe" aria-hidden="true" />
    </header>
  );
}
