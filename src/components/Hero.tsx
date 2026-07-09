import { ChevronDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/50 to-stone-950" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <div className="mb-6 flex justify-center">
          <Sparkles className="h-10 w-10 text-amber-400" />
        </div>
        <h1 className="mb-6 text-5xl font-light tracking-[0.15em] text-white md:text-7xl uppercase">
          Essence of Eternity
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-stone-300">
          A symphony of rare botanicals and modern alchemy. Discover the
          fragrance that captures your untold story.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#collection"
            className="rounded-full bg-amber-400 px-10 py-3 text-sm font-medium tracking-widest text-stone-950 transition-all hover:bg-amber-300 uppercase"
          >
            Discover
          </a>
          <a
            href="#about"
            className="rounded-full border border-stone-600 px-10 py-3 text-sm tracking-widest text-stone-300 transition-all hover:border-amber-400 hover:text-amber-300 uppercase"
          >
            Our Story
          </a>
        </div>
      </div>

      <a
        href="#collection"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-stone-500"
      >
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  );
}
