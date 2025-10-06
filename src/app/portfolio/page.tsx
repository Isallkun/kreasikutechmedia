export default function PortfolioPage() {
  const items = [
    { title: "Nengndi Apps", tag: "Tourism • Pasuruan", url: "#" },
    { title: "Desa Digital Demo", tag: "Public Sector • Template", url: "#" },
    { title: "UMKM Catalog", tag: "Commerce • Template", url: "#" },
    { title: "Event Portal", tag: "Community • Demo", url: "#" },
  ];
  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="text-3xl font-extrabold">Portfolio</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Beberapa produk & template yang kami kembangkan.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <a key={p.title} href={p.url} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md">
            <div className="aspect-[4/3] w-full rounded-xl bg-gradient-to-tr from-slate-100 to-slate-200" />
            <div className="mt-3 text-xs font-medium text-emerald-700">{p.tag}</div>
            <div className="text-lg font-semibold">{p.title}</div>
          </a>
        ))}
      </div>
    </main>
  );
}
