export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-emerald-300">{eyebrow}</p>
      <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">{description}</p>
    </div>
  );
}
