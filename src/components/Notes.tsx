import { Flower2, Droplets, Wind, Sun, Leaf, Sparkles } from "lucide-react";

const notes = [
  {
    icon: Flower2,
    title: "Top Notes",
    desc: "Bergamot, Neroli, Pink Pepper",
    color: "text-rose-300",
  },
  {
    icon: Droplets,
    title: "Heart Notes",
    desc: "Jasmine, Iris, Rose Absolute",
    color: "text-violet-300",
  },
  {
    icon: Wind,
    title: "Base Notes",
    desc: "Oud, Amber, Sandalwood",
    color: "text-amber-300",
  },
  {
    icon: Sun,
    title: "Citrus Accord",
    desc: "Lemon, Grapefruit, Mandarin",
    color: "text-yellow-300",
  },
  {
    icon: Leaf,
    title: "Green Accord",
    desc: "Oakmoss, Vetiver, Sage",
    color: "text-emerald-300",
  },
  {
    icon: Sparkles,
    title: "Oriental Accord",
    desc: "Vanilla, Benzoin, Labdanum",
    color: "text-orange-300",
  },
];

export default function Notes() {
  return (
    <section id="notes" className="bg-stone-900 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-2 block text-xs tracking-[0.3em] text-amber-400 uppercase">
            Olfactory Architecture
          </span>
          <h2 className="text-4xl font-light tracking-wide text-white md:text-5xl">
            Fragrance Notes
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-amber-400/60" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => {
            const Icon = n.icon;
            return (
              <div
                key={n.title}
                className="group rounded-sm border border-stone-800 bg-stone-950/50 p-6 transition-all hover:border-amber-400/30 hover:bg-stone-950"
              >
                <Icon
                  className={`mb-4 h-8 w-8 transition-transform group-hover:scale-110 ${n.color}`}
                />
                <h3 className="text-sm font-medium tracking-widest text-white uppercase">
                  {n.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">
                  {n.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
