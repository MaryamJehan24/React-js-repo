import { useMemo, useState } from "react";
import WorkshopCard from "../components/WorkshopCard";
import WorkshopDetails from "../components/WorkshopDetails";

const workshops = [
  { id: 1, title: "Design Your First Website", category: "Design", description: "Learn page structure, color balance and simple layouts while planning a small personal website.", duration: "3 sessions", level: "Beginner", rating: "4.9", format: "Online" },
  { id: 2, title: "JavaScript Essentials", category: "Development", description: "Practice variables, functions, conditions and events through small beginner-friendly exercises.", duration: "5 sessions", level: "Beginner", rating: "4.8", format: "Online" },
  { id: 3, title: "Confident Public Speaking", category: "Communication", description: "Organize your thoughts, prepare a short talk and present ideas with greater confidence.", duration: "2 sessions", level: "All levels", rating: "4.7", format: "In person" },
  { id: 4, title: "Everyday Photography", category: "Creative", description: "Explore framing, natural light and composition using the camera you already have.", duration: "3 sessions", level: "Beginner", rating: "4.9", format: "In person" },
  { id: 5, title: "Build Better Study Habits", category: "Personal Growth", description: "Plan study time, break large tasks into smaller steps and review your progress.", duration: "2 sessions", level: "All levels", rating: "4.6", format: "Online" },
  { id: 6, title: "Introduction to UI Design", category: "Design", description: "Understand spacing, typography and reusable interface elements in a practical mini project.", duration: "4 sessions", level: "Beginner", rating: "4.8", format: "Online" }
];

const categories = ["All", ...new Set(workshops.map((item) => item.category))];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);

  const filteredWorkshops = useMemo(() => workshops.filter((workshop) => {
    const matchesSearch = `${workshop.title} ${workshop.description}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || workshop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }), [searchTerm, selectedCategory]);

  return (
    <main>
      <section className="bg-stone-900 px-5 py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-orange-300">Small steps. New skills.</p>
            <h1 className="text-4xl font-black leading-tight sm:text-6xl">Make room for your <span className="text-orange-300">next idea.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">Find practical workshops that help you learn, create and grow at your own pace.</p>
            <a href="#workshops" className="mt-8 inline-flex rounded-xl bg-orange-700 px-6 py-3 font-bold text-white transition hover:bg-orange-400">Explore workshops <span className="ml-2">→</span></a>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-orange-500 to-rose-600 p-8 shadow-2xl sm:p-12">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-100">Your learning space</p>
            <div className="mt-8 space-y-4">
              {["Explore a topic", "Choose a workshop", "Put your new skill to work"].map((step, index) => (
                <div key={step} className="flex items-center gap-4 rounded-2xl bg-white/15 p-4 backdrop-blur">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-black text-orange-700">{index + 1}</span>
                  <span className="font-semibold">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="workshops" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="text-sm font-bold uppercase tracking-widest text-orange-700">Find your starting point</p><h2 className="mt-2 text-3xl font-black text-stone-900">Explore workshops</h2><p className="mt-2 text-stone-500">Search by topic or choose a category.</p></div>
          <div className="w-full md:max-w-sm"><label htmlFor="workshop-search" className="mb-2 block text-sm font-semibold text-stone-600">Search workshops</label><input id="workshop-search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Try design or JavaScript..." className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-orange-600 focus:ring-4 focus:ring-orange-100" /></div>
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {categories.map((category) => <button key={category} onClick={() => setSelectedCategory(category)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selectedCategory === category ? "bg-orange-700 text-white" : "bg-white text-stone-600 ring-1 ring-slate-200 hover:bg-orange-50"}`}>{category}</button>)}
        </div>
        <p className="mt-7 text-sm text-stone-500">Showing <strong className="text-stone-800">{filteredWorkshops.length}</strong> workshop(s)</p>
        {filteredWorkshops.length ? <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filteredWorkshops.map((workshop) => <WorkshopCard key={workshop.id} workshop={workshop} onSelect={setSelectedWorkshop} />)}</div> : <div className="mt-4 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center text-stone-500">No workshops found. Try another search or category.</div>}
      </section>
      <WorkshopDetails workshop={selectedWorkshop} onClose={() => setSelectedWorkshop(null)} />
    </main>
  );
}
