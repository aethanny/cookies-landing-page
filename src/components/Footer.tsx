import { Sparkles, Camera, MessageCircle, Video, Mail } from "lucide-react";

const links = {
  Shop: ["All Fragrances", "Discovery Set", "Gift Cards", "Bestsellers"],
  Support: ["Shipping", "Returns", "FAQ", "Contact"],
  Company: ["About Us", "Sustainability", "Press", "Careers"],
};

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a
              href="#"
              className="mb-4 flex items-center gap-2 text-amber-400"
            >
              <Sparkles className="h-5 w-5" />
              <span className="text-lg font-semibold tracking-widest uppercase">
                Aura
              </span>
            </a>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-stone-500">
              Crafting memories through scent since 2019. Each bottle tells a
              story.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-stone-500 transition-colors hover:text-amber-400"
              >
                <Camera className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-stone-500 transition-colors hover:text-amber-400"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-stone-500 transition-colors hover:text-amber-400"
              >
                <Video className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-stone-500 transition-colors hover:text-amber-400"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="mb-4 text-xs font-medium tracking-widest text-white uppercase">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-stone-500 transition-colors hover:text-amber-400"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-stone-800 pt-8 text-center text-xs text-stone-600">
          &copy; {new Date().getFullYear()} Aura Atelier. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
