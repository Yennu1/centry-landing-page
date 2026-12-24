"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CentryLogo from "@/components/ui/CentryLogo";
import StaggeredMenu from "@/components/ui/StaggeredMenu";
import { NAV_LINKS } from "@/lib/constants";

const MENU_ITEMS = NAV_LINKS.map((l) => ({
  label: l.label,
  ariaLabel: `Go to ${l.label}`,
  link: l.href,
}));

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4563EA]";

// Belongs to the hero: it scrolls away with the page instead of following it
export default function FloatingNavbar() {
  return (
    <>
      <header
        className="pointer-events-none absolute inset-x-0 top-4 z-50 hidden lg:block"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        <nav className="relative mx-auto flex h-[52px] max-w-[1240px] items-stretch justify-between px-8 *:pointer-events-auto">
          <Link
            href="/"
            aria-label="Centry home"
            className={`glass-pill -ml-3 flex items-center pr-5 pl-3 ${FOCUS}`}
          >
            <CentryLogo size="md" tone="brand" />
          </Link>

          <ul className="glass-pill absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center px-1.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`flex h-10 items-center rounded-full px-4 text-[0.88rem] font-semibold text-[#121A3E] transition-colors duration-200 hover:bg-white/80 ${FOCUS}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="glass-pill -mr-3 flex items-center gap-1 px-1.5">
            <Link
              href="https://app.centrycms.com"
              className={`flex h-10 items-center rounded-full px-4 text-[0.88rem] font-semibold text-[#121A3E] transition-colors duration-200 hover:bg-white/80 ${FOCUS}`}
            >
              Sign In
            </Link>
            <Link
              href="https://app.centrycms.com"
              className={`flex h-10 items-center gap-1.5 rounded-full bg-[#4563EA] pr-3.5 pl-4 text-[0.88rem] font-semibold text-white transition-colors duration-200 hover:bg-[#3450CF] ${FOCUS}`}
            >
              Get Started
              <ArrowUpRight className="size-4" strokeWidth={2.2} />
            </Link>
          </div>
        </nav>
      </header>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-50 h-svh overflow-hidden lg:hidden">
        <StaggeredMenu
          position="right"
          floatingHeader
          items={MENU_ITEMS}
          colors={["#1B2352", "#4F6BED"]}
          menuButtonColor="#121A3E"
          openMenuButtonColor="#121A3E"
        />
      </div>
    </>
  );
}
