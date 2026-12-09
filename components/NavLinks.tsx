"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";

/* The current page is marked for screen readers and underlined in yellow. */
export default function NavLinks({ className, linkClassName }: { className: string; linkClassName: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className={className}>
      {nav.map((item) => {
        const current = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? "page" : undefined}
            className={`${linkClassName} underline-offset-8 decoration-2 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-hivis`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
