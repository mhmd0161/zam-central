import { Star } from "lucide-react";

const reviews = [
  {
    name: "Aisha",
    location: "London, UK",
    text: "Spotless, modern and exactly as pictured. The check-in was seamless and the location couldn't be better. We'll be back!",
  },
  {
    name: "Daniel",
    location: "Berlin, DE",
    text: "Perfect for a weekend in the city. Comfortable bed, great Wi-Fi for working in the morning and a fantastic kitchen.",
  },
  {
    name: "Priya",
    location: "Manchester, UK",
    text: "Beautifully designed apartment. The host responded within minutes whenever we needed anything. Highly recommend.",
  },
  {
    name: "Marco",
    location: "Milan, IT",
    text: "Honestly one of the nicest short-stays I've booked. Felt more like a boutique hotel than an Airbnb.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent">
              Guest love
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-tight">
              Loved by guests.
            </h2>
          </div>

          <div className="flex items-center gap-3 text-brand">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="fill-brand-accent text-brand-accent"
                />
              ))}
            </div>
            <span className="font-semibold">4.96</span>
            <span className="text-gray-500 text-sm">128 reviews</span>
          </div>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="hover-lift bg-white rounded-2xl p-7 border border-gray-200 shadow-soft"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-brand-accent text-brand-accent"
                  />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-5">
                <p className="font-semibold">{r.name}</p>
                <p className="text-sm text-gray-500">{r.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
