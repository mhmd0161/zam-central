import { ShieldCheck, Sparkles, Headphones } from "lucide-react";

const points = [
  {
    icon: ShieldCheck,
    title: "Trusted hosts",
    text: "Verified, professionally managed properties — no surprises at check-in.",
  },
  {
    icon: Sparkles,
    title: "Hotel-grade clean",
    text: "Each apartment is professionally cleaned between every guest stay.",
  },
  {
    icon: Headphones,
    title: "24/7 support",
    text: "A real person available throughout your stay if anything comes up.",
  },
];

export default function About() {
  return (
    <section className="py-24 md:py-32 bg-brand text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <p className="text-sm font-semibold tracking-widest uppercase text-rose-400">
            About ZAM Central
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-tight">
            A new way<br />to stay in the city.
          </h2>
          <p className="mt-6 text-lg text-white/75 leading-relaxed">
            ZAM Central curates a small, hand-picked collection of short-stay
            apartments in prime city-centre locations. Every space is designed
            for comfort, photographed honestly and managed by a team that cares
            about your stay as much as you do.
          </p>
          <p className="mt-4 text-lg text-white/75 leading-relaxed">
            Whether you&apos;re visiting for business, a city break or
            something in between — we&apos;ll have somewhere that feels like
            home from the moment you walk in.
          </p>
        </div>

        <div className="space-y-5">
          {points.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-brand-accent/20 p-2.5">
                  <Icon size={22} className="text-rose-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{title}</h3>
                  <p className="mt-1 text-white/70 leading-relaxed">{text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
