'use client'
import Link from "next/link";
import { useState } from "react";
import { useThemeStore } from "@/store/useThemeStore";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <nav
        role="navigation"
        aria-label="Primary"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex h-14 items-center justify-between">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 rounded"
          >
            Solve Ease
          </Link>

          <div className="flex items-center gap-2">
            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              aria-controls="primary-menu"
              className="sm:hidden p-2 rounded-md border focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true">☰</span>
            </button>

            {/* Theme toggle */}
            <button
              aria-label="Toggle theme"
              className="hidden sm:inline-flex p-2 rounded-md border ml-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
              onClick={() => useThemeStore.getState().toggle()}
            >
              🌓
            </button>

            {/* Desktop menu */}
            <ul className="hidden sm:flex gap-6 text-sm">
              <li>
                <Link
                  href="/features"
                  className="hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 rounded"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 rounded"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 rounded"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile menu */}
        <ul
          id="primary-menu"
          className={`sm:hidden py-2 space-y-2 text-sm ${open ? "" : "hidden"}`}
        >
          <li>
            <Link
              href="/features"
              className="block py-2 px-2 rounded hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
              onClick={() => setOpen(false)}
            >
              Features
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="block py-2 px-2 rounded hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
              onClick={() => setOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="block py-2 px-2 rounded hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}