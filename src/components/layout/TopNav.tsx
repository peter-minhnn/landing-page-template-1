"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Globe, Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/brand-logo";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Cases", href: "#cases" },
  { label: "Magazine", href: "#magazine" },
  { label: "Company", href: "#company" },
];

export function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-canvas border-b border-hairline">
        <nav className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-12">
          {/* Logo / Wordmark */}
          <Link href="/" className="flex items-center gap-3 group">
            <BrandLogo />
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-nav-link text-body hover:text-on-dark transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right cluster */}
          <div className="flex items-center gap-2">
            <button
              className="hidden md:inline-flex size-10 items-center justify-center rounded-full hover:bg-surface-card transition-colors"
              aria-label="Search"
            >
              <Search className="size-4 text-body" />
            </button>
            <button className="hidden md:inline-flex size-10 items-center justify-center rounded-full hover:bg-surface-card transition-colors">
              <Globe className="size-4 text-body" />
            </button>
            <Button variant="primary" size="sm" className="hidden md:inline-flex">
              Contact
            </Button>

            {/* Hamburger */}
            <button
              className="inline-flex md:hidden size-10 items-center justify-center rounded-full hover:bg-surface-card transition-colors"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-canvas flex flex-col transition-transform duration-400 md:hidden",
          menuOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* M stripe at top */}
        <div className="flex h-1 w-full shrink-0">
          <div className="flex-1 bg-m-blue-light" />
          <div className="flex-1 bg-m-blue-dark" />
          <div className="flex-1 bg-m-red" />
        </div>

        <div className="flex items-center justify-between px-6 h-16 border-b border-hairline">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <BrandLogo className="h-6" />
          </Link>
          <button
            className="size-10 flex items-center justify-center rounded-full hover:bg-surface-card transition-colors"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <ul className="flex flex-col px-6 pt-8 gap-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="flex items-center justify-between text-[20px] font-bold text-on-dark py-2 border-b border-hairline"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <ChevronRight className="size-5 text-muted" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-auto px-6 pb-12 flex flex-col gap-4">
          <Button variant="primary" className="w-full">
            Contact Us
          </Button>
          <div className="flex gap-4 justify-center">
            <button
              className="size-10 flex items-center justify-center rounded-full border border-hairline"
              aria-label="Search"
            >
              <Search className="size-4" />
            </button>
            <button className="size-10 flex items-center justify-center rounded-full border border-hairline">
              <Globe className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
