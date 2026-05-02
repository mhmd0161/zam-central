import { Instagram, Facebook, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-xl font-semibold tracking-tight">
            ZAM <span className="text-brand-accent">Central</span>
          </p>
          <p className="mt-3 text-sm text-gray-600 max-w-xs">
            Boutique short-stay apartments in the heart of the city.
          </p>
        </div>

        <div>
          <p className="font-semibold text-sm uppercase tracking-widest text-gray-500">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#property" className="hover:text-brand-accent">The Apartment</a></li>
            <li><a href="#amenities" className="hover:text-brand-accent">Amenities</a></li>
            <li><a href="#gallery" className="hover:text-brand-accent">Gallery</a></li>
            <li><a href="#reviews" className="hover:text-brand-accent">Reviews</a></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-sm uppercase tracking-widest text-gray-500">
            Get in touch
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="mailto:hello@zamcentral.com"
                className="inline-flex items-center gap-2 hover:text-brand-accent"
              >
                <Mail size={14} /> hello@zamcentral.com
              </a>
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="rounded-full bg-gray-100 hover:bg-gray-200 p-2.5"
            >
              <Instagram size={16} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="rounded-full bg-gray-100 hover:bg-gray-200 p-2.5"
            >
              <Facebook size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} ZAM Central. All rights reserved.</p>
          <p>Site by your friendly neighbourhood developer.</p>
        </div>
      </div>
    </footer>
  );
}
