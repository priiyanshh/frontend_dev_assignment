import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">Solve Ease</Link>
          <button
            aria-label="Toggle menu"
            className="sm:hidden p-2 rounded-md border"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
          <ul className="hidden sm:flex gap-6 text-sm">
            <li><Link href="/features" className="hover:text-blue-600">Features</Link></li>
            <li><Link href="/about" className="hover:text-blue-600">About</Link></li>
            <li><Link href="/contact" className="hover:text-blue-600">Contact</Link></li>
          </ul>
        </div>
        {open && (
          <ul className="sm:hidden py-2 space-y-2 text-sm">
            <li><Link href="/features" className="block py-2">Features</Link></li>
            <li><Link href="/about" className="block py-2">About</Link></li>
            <li><Link href="/contact" className="block py-2">Contact</Link></li>
          </ul>
        )}
      </nav>
    </header>
  );
}