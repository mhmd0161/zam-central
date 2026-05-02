import {
  Wifi,
  Tv,
  Utensils,
  Car,
  Wind,
  WashingMachine,
  KeyRound,
  Coffee,
} from "lucide-react";

const items = [
  { icon: Wifi, title: "Fast Wi-Fi", text: "Fibre broadband perfect for working remotely." },
  { icon: Tv, title: "Smart TV", text: "Netflix, Prime Video and apps ready to log into." },
  { icon: Utensils, title: "Full Kitchen", text: "Cook in with a fully-equipped modern kitchen." },
  { icon: Wind, title: "Climate Control", text: "Heating and cooling for comfort year-round." },
  { icon: WashingMachine, title: "Washer & Dryer", text: "In-apartment laundry for longer stays." },
  { icon: Coffee, title: "Coffee Bar", text: "Espresso machine, French press and fresh beans." },
  { icon: Car, title: "Free Parking", text: "On-site parking included with your stay." },
  { icon: KeyRound, title: "Self Check-in", text: "Smart-lock access — arrive on your schedule." },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent">
            What&apos;s included
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-tight">
            Everything you need.<br />Nothing you don&apos;t.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Each ZAM Central stay comes fully kitted out so you can settle in
            the moment you arrive.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="hover-lift bg-white rounded-2xl p-6 border border-gray-200"
            >
              <Icon size={26} className="text-brand-accent" />
              <h3 className="mt-4 font-semibold text-lg">{title}</h3>
              <p className="mt-1 text-sm text-gray-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
