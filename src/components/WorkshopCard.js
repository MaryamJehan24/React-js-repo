export default function WorkshopCard({ workshop, onSelect }) {
  return (
    <article className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-700">{workshop.category}</span>
        <span className="text-sm font-semibold text-rose-600">★ {workshop.rating}</span>
      </div>
      <h3 className="text-xl font-bold text-stone-900">{workshop.title}</h3>
      <p className="mt-3 flex-1 leading-7 text-stone-500">{workshop.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
        <span className="text-sm font-semibold text-stone-600">{workshop.duration}</span>
        <button onClick={() => onSelect(workshop)} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-800">View details</button>
      </div>
    </article>
  );
}
