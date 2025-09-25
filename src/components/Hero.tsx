import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
          Build polished UIs fast with{" "}
          <span className="text-blue-600">React + Tailwind</span>
        </h1>
        <p className="mt-4 text-gray-600">
          Modern, accessible, and responsive components with great DX.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link href="/get-started" className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Get Started
          </Link>
          <Link href="/docs" className="inline-flex items-center justify-center rounded-md border px-4 py-2 hover:bg-gray-50">
            Docs
          </Link>
        </div>
      </div>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border bg-gray-50">
        <Image
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop"
          alt="Dashboard preview"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}