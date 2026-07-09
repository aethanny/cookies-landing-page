const images = [
  "https://images.unsplash.com/photo-1592945403244-b3cd3471b29a?w=600&q=80",
  "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80",
  "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600&q=80",
  "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&q=80",
  "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80",
  "https://images.unsplash.com/photo-1547887535-c5b4c82a9fdc?w=600&q=80",
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-stone-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-2 block text-xs tracking-[0.3em] text-amber-400 uppercase">
            Visual Diary
          </span>
          <h2 className="text-4xl font-light tracking-wide text-white md:text-5xl">
            The Gallery
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-amber-400/60" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-sm"
            >
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${src})` }}
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/30" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
