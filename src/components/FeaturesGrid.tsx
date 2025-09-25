import FeatureCard from "./FeatureCard";

const features = [
  { title: "TypeScript", desc: "Safer refactors & DX", icon: "🛡️" },
  { title: "Tailwind", desc: "Utility-first styling", icon: "🎨" },
  { title: "Performance", desc: "Lazy load & split", icon: "🚀" },
  { title: "Accessibility", desc: "Semantic & ARIA", icon: "♿" },
];

export default function FeaturesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16">
      <h2 className="text-xl font-semibold mb-4">Features</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f) => (
          <FeatureCard key={f.title} {...f} />
        ))}
      </div>
    </section>
  );
}