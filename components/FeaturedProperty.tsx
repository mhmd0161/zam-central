import { Star, Users, BedDouble, Bath, MapPin } from "lucide-react";

const stats = [
  { icon: Users, label: "Up to 4 guests" },
  { icon: BedDouble, label: "2 bedrooms" },
  { icon: Bath, label: "1 bathroom" },
  { icon: MapPin, label: "Central location" },
];

export default function FeaturedProperty() {
  return (
    <section id="property" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image stack */}
          <div className="grid grid-cols-2 gap-3">
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
              alt="Living room"
              className="rounded-2xl object-cover h-64 md:h-80 w-full col-span-2 shadow-card"
            />
            <img
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80"
              alt="Bedroom"
              className="rounded-2xl object-cover h-40 md:h-48 w-full shadow-soft"
            />
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80"
              alt="Kitchen"
              className="rounded-2xl object-cover h-40 md:h-48 w-full shadow-soft"
            />
          </div>

          {/* Copy */}
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent">
              Featured Stay
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-tight">
              The Central Loft
            </h2>
            <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
              <Star size={16} className="fill-brand-accent text-brand-accent" />
              <span className="font-semibold text-brand">4.96</span>
              <span>· 128 reviews</span>
              <span className="mx-2">·</span>
              <span>City Centre</span>
            </div>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              A bright, modern apartment minutes from the city&apos;s best
              restaurants, shops and transport links. Designed with hosts and
              guests in mind — fast Wi-Fi, dedicated workspace and a
              fully-equipped kitchen. Perfect for short business trips, weekend
              breaks and family getaways.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3"
                >
                  <Icon size={18} className="text-brand-accent" />
                  <span className="text-sm font-medium text-brand">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold">£120</span>
              <span className="text-gray-500">/ night</span>
            </div>

            <a
              href="#book"
              className="mt-6 inline-flex rounded-full bg-brand-accent hover:bg-rose-700 transition-colors px-7 py-3.5 text-base font-semibold text-white"
            >
              Check availability
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
