import { Sparkles, Award, Globe } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-stone-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div
            className="aspect-[4/3] rounded-sm bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80)",
            }}
          />

          <div>
            <span className="mb-2 block text-xs tracking-[0.3em] text-amber-400 uppercase">
              Heritage
            </span>
            <h2 className="mb-6 text-4xl font-light tracking-wide text-white md:text-5xl">
              The Art of Perfumery
            </h2>
            <p className="mb-8 leading-relaxed text-stone-400">
              Born in the heart of Grasse, France, Aura Atelier combines
              centuries-old craftsmanship with modern innovation. Each fragrance
              is a journey — meticulously composed by master perfumers who
              source the finest ingredients from across the globe.
            </p>

            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  icon: Sparkles,
                  label: "Handcrafted",
                  desc: "Small-batch artisanal production",
                },
                {
                  icon: Award,
                  label: "Award-Winning",
                  desc: "3x FiFi Award finalists",
                },
                {
                  icon: Globe,
                  label: "Sustainable",
                  desc: "Ethically sourced ingredients",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="text-center">
                    <Icon className="mx-auto mb-2 h-6 w-6 text-amber-400" />
                    <h4 className="text-sm font-medium text-white">
                      {item.label}
                    </h4>
                    <p className="mt-1 text-xs text-stone-500">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
