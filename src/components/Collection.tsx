import { Star } from "lucide-react";

const perfumes = [
  {
    name: "Nocturnal Bloom",
    notes: "Jasmine · Amber · Musk",
    price: "$185",
    image:
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80",
    rating: 5,
  },
  {
    name: "Velvet Ember",
    notes: "Saffron · Oud · Vanilla",
    price: "$210",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3cd3471b29a?w=600&q=80",
    rating: 5,
  },
  {
    name: "Crystal Rain",
    notes: "Bergamot · Iris · Cedar",
    price: "$165",
    image:
      "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600&q=80",
    rating: 4,
  },
  {
    name: "Golden Hour",
    notes: "Neroli · Honey · Sandalwood",
    price: "$195",
    image:
      "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&q=80",
    rating: 5,
  },
];

export default function Collection() {
  return (
    <section id="collection" className="bg-stone-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-2 block text-xs tracking-[0.3em] text-amber-400 uppercase">
            Signature Line
          </span>
          <h2 className="text-4xl font-light tracking-wide text-white md:text-5xl">
            The Collection
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-amber-400/60" />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {perfumes.map((p) => (
            <div
              key={p.name}
              className="group relative overflow-hidden rounded-sm bg-stone-900 transition-all hover:-translate-y-1"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${p.image})` }}
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-medium text-white">{p.name}</h3>
                <p className="mt-1 text-xs tracking-wider text-stone-400">
                  {p.notes}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-amber-400">
                    {p.price}
                  </span>
                  <div className="flex gap-0.5">
                    {Array.from({ length: p.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
