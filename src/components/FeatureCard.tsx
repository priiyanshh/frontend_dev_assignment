type Props = { title: string; desc: string; icon?: string; };
export default function FeatureCard({ title, desc, icon = "⚡" }: Props) {
  return (
    <div className="rounded-lg border p-4 hover:shadow-md transition-shadow" role="article" aria-label={title}>
      <div className="text-2xl">{icon}</div>
      <h3 className="mt-2 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-gray-600">{desc}</p>
    </div>
  );
}