import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { brand, process, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description: `Residential interior design services offered by ${brand.name} in ${brand.location}.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative flex h-[50vh] min-h-[380px] items-end overflow-hidden bg-charcoal text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=2200&q=80&auto=format&fit=crop"
          alt="Considered kitchen interior with natural materials"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="section relative z-10 pb-16">
          <p className="text-xs uppercase tracking-widest-plus text-beige">
            What We Do
          </p>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl">Services</h1>
        </div>
      </section>

      <section className="section py-24 md:py-32">
        <div className="grid grid-cols-1 divide-y divide-line border-t border-line">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:items-center"
            >
              <p className="font-serif text-3xl text-bronze md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="font-serif text-2xl text-charcoal md:col-span-4">
                {service.name}
              </p>
              <p className="text-sm leading-relaxed text-charcoal-soft md:col-span-6">
                {service.description}
              </p>
              <Link
                href="/contact"
                className="text-sm uppercase tracking-widest-plus text-bronze hover:text-bronze-dark md:col-span-1 md:text-right"
              >
                Enquire
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-charcoal py-24 text-ivory md:py-32">
        <div className="section">
          <p className="text-xs uppercase tracking-widest-plus text-beige">
            How We Work
          </p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl md:text-4xl">
            Our Process
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step) => (
              <div key={step.step} className="border-t border-ivory/15 pt-6">
                <p className="font-serif text-3xl text-bronze">{step.step}</p>
                <p className="mt-3 font-serif text-lg">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-24 text-center md:py-28">
        <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-snug text-charcoal md:text-4xl">
          Tell us about your project — we&apos;ll take it from there.
        </h2>
        <Link
          href="/contact"
          className="mt-10 inline-block rounded-full bg-charcoal px-8 py-3.5 text-sm uppercase tracking-widest-plus text-ivory transition-colors hover:bg-bronze"
        >
          Request a Consultation
        </Link>
      </section>
    </>
  );
}
