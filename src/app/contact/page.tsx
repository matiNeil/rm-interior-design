import Image from "next/image";
import type { Metadata } from "next";
import { brand } from "@/lib/site-data";
import { ConsultationForm } from "./consultation-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a consultation with ${brand.name}.`,
};

export default function ContactPage() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      <div className="section flex flex-col justify-center py-24 md:py-32">
        <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
          Get in Touch
        </p>
        <h1 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl">
          Tell us about
          <br />
          your project.
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-charcoal-soft">
          Share a few details and our team will be in touch within two
          business days to schedule an initial consultation.
        </p>

        <div className="mt-12 max-w-lg">
          <ConsultationForm />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-line pt-8 text-sm text-charcoal-soft sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
              Studio
            </p>
            <p className="mt-2">{brand.address}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
              Call / WhatsApp
            </p>
            <a href={`tel:${brand.phone}`} className="mt-2 block hover:text-bronze">
              {brand.phone}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
              Email
            </p>
            <a href={`mailto:${brand.email}`} className="mt-2 block hover:text-bronze">
              {brand.email}
            </a>
          </div>
        </div>
      </div>

      <div className="relative min-h-[50vh] lg:min-h-full">
        <Image
          src="https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1600&q=80&auto=format&fit=crop"
          alt="Warm, considered kitchen interior"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
