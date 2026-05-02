import { ArrowRight } from "lucide-react";

// TODO: Replace with the real Airbnb listing URL once provided.
const AIRBNB_URL = "#";

export default function BookingCTA() {
  return (
    <section
      id="book"
      className="relative py-24 md:py-32 overflow-hidden text-white"
    >
      <img
        src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=2000&q=80"
        alt="City apartment at dusk"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div id="contact" className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-rose-300">
          Ready when you are
        </p>
        <h2 className="mt-3 font-display text-4xl md:text-6xl font-semibold leading-tight">
          Book your stay<br />with ZAM Central.
        </h2>
        <p className="mt-5 text-lg text-white/80 max-w-2xl mx-auto">
          Check live availability and reserve directly through Airbnb. Free
          cancellation on most dates.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent hover:bg-rose-700 transition-colors px-8 py-4 text-base font-semibold"
          >
            Book on Airbnb <ArrowRight size={18} />
          </a>
          <a
            href="mailto:hello@zamcentral.com"
            className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur hover:bg-white/25 transition-colors px-8 py-4 text-base font-semibold"
          >
            Contact the host
          </a>
        </div>

        <p className="mt-6 text-sm text-white/60">
          Direct enquiries: hello@zamcentral.com
        </p>
      </div>
    </section>
  );
}
