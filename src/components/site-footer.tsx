import Link from "next/link";
import { brand, services } from "@/lib/site-data";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/70 bg-ivory-dim">
      <div className="section grid grid-cols-1 gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl text-charcoal">{brand.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal-soft">
            {brand.subline}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
            Studio
          </p>
          <ul className="mt-4 space-y-2 text-sm text-charcoal-soft">
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link href="/services" className="hover:text-bronze">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-charcoal-soft">
            <li>{brand.address}</li>
            <li>
              <a href={`tel:${brand.phone}`} className="hover:text-bronze">
                {brand.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.email}`} className="hover:text-bronze">
                {brand.email}
              </a>
            </li>
            <li className="flex gap-4 pt-1">
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bronze"
              >
                Instagram
              </a>
              <a
                href={brand.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bronze"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="section flex flex-col items-center justify-between gap-4 border-t border-line/70 py-6 text-xs text-charcoal-soft md:flex-row">
        <p>
          © {year} {brand.name}. All rights reserved.
        </p>
        <p>{brand.location}</p>
      </div>
      <div className="section flex justify-center border-t border-line/70 py-6 text-xs text-charcoal-soft">
        <a
          href="https://www.forgestackx.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80"
        >
          Powered by <span className="text-red-600">Forge</span>
          <span className="text-blue-600">StackX</span>
        </a>
      </div>
    </footer>
  );
}
