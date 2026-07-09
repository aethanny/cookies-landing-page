import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Claire D.",
    role: "Fragrance Collector",
    quote:
      "Nocturnal Bloom is poetry in a bottle. The jasmine heart lingers for hours — I've never received so many compliments.",
  },
  {
    name: "Marcus L.",
    role: "Luxury Buyer",
    quote:
      "Velvet Ember redefined what I expect from a gourmand fragrance. The saffron top is breathtaking.",
  },
  {
    name: "Aiko T.",
    role: "Beauty Editor",
    quote:
      "Aura Atelier's attention to detail is unmatched. Crystal Rain is my new signature scent — crisp, clean, unforgettable.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-stone-900 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-2 block text-xs tracking-[0.3em] text-amber-400 uppercase">
            Testimonials
          </span>
          <h2 className="text-4xl font-light tracking-wide text-white md:text-5xl">
            Voices of Aura
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-amber-400/60" />
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative rounded-sm border border-stone-800 bg-stone-950/50 p-8"
            >
              <Quote className="mb-4 h-8 w-8 text-amber-400/30" />

              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="mb-6 leading-relaxed text-stone-300 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div>
                <p className="text-sm font-medium text-white">{t.name}</p>
                <p className="text-xs text-stone-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
