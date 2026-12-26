export default function About() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-5xl px-5 py-20">
      <p className="text-sm font-bold uppercase tracking-widest text-orange-700">About SkillSpring</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-stone-900 sm:text-5xl">Learning feels better when it starts with curiosity.</h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-stone-600">SkillSpring is a simple workshop discovery concept. It brings useful beginner-friendly topics into one place so learners can explore different interests without feeling overwhelmed.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {[["Our purpose", "Make learning opportunities easier to explore."], ["Our approach", "Keep topics practical, clear and approachable."], ["Our belief", "Progress begins with one small step."]].map(([title, description]) => <article key={title} className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm"><h2 className="text-xl font-bold text-stone-900">{title}</h2><p className="mt-3 leading-7 text-stone-500">{description}</p></article>)}
      </div>
    </main>
  );
}
