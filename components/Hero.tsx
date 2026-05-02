import { Star, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[100vh] min-h-[640px] w-full overflow-hidden">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=2000&q=80"
        alt="ZAM Central apartment interior"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-end pb-24 md:pb-32 text-white">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-5 text-sm font-medium">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur px-3 py-1">
              <Star size={14} className="fill-white" /> Superhost
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur px-3 py-1">
              <MapPin size={14} /> City Centre
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight">
            Stay in the heart<br />of the city.
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/85 max-w-xl">
            Boutique short-stay apartments by ZAM Central — designed for
            travellers who want comfort, style and a perfect location.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#book"
              className="rounded-full bg-brand-accent hover:bg-rose-700 transition-colors px-7 py-3.5 text-base font-semibold"
            >
              Book on Airbnb
            </a>
            <a
              href="#property"
              className="rounded-full bg-white/15 backdrop-blur hover:bg-white/25 transition-colors px-7 py-3.5 text-base font-semibold"
            >
              View the apartment
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/70 text-xs tracking-widest uppercase">
        Scroll
      </div>
    </section>
  );
}
