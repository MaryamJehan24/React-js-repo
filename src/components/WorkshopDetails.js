export default function WorkshopDetails({ workshop, onClose }) {
  if (!workshop) return null;
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-stone-900/60 p-4" onClick={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="detail-title" className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase text-orange-700">{workshop.category}</span>
          <button onClick={onClose} aria-label="Close details" className="text-2xl leading-none text-stone-400 hover:text-stone-900">×</button>
        </div>
        <h2 id="detail-title" className="mt-5 text-2xl font-black text-stone-900">{workshop.title}</h2>
        <p className="mt-3 leading-7 text-stone-600">{workshop.description}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-orange-50 p-4 text-sm">
          <p><span className="block text-stone-400">Duration</span><strong>{workshop.duration}</strong></p>
          <p><span className="block text-stone-400">Level</span><strong>{workshop.level}</strong></p>
          <p><span className="block text-stone-400">Rating</span><strong>★ {workshop.rating}/5</strong></p>
          <p><span className="block text-stone-400">Format</span><strong>{workshop.format}</strong></p>
        </div>
        <button onClick={onClose} className="mt-6 w-full rounded-xl bg-orange-700 py-3 font-bold text-white hover:bg-orange-800">Got it</button>
      </section>
    </div>
  );
}
