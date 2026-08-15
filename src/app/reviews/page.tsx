import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { brand, reviews } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Reviews",
  description: `What clients say about working with ${brand.name}.`,
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-bronze" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1"
          className="h-4 w-4"
        >
          <path d="M10 1.5l2.6 5.5 6 .7-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.7l6-.7L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <section className="relative flex h-[50vh] min-h-[380px] items-end overflow-hidden bg-charcoal text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=2200&q=80&auto=format&fit=crop"
          alt="Softly styled bedroom interior"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="section relative z-10 pb-16">
          <p className="text-xs uppercase tracking-widest-plus text-beige">
            Client Words
          </p>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl">Reviews</h1>
        </div>
      </section>

      <section className="section py-24 md:py-32">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          {reviews.map((r) => (
            <div key={r.name} className="border-t border-line pt-6">
              <Stars rating={r.rating} />
              <p className="mt-4 font-serif text-xl leading-relaxed text-charcoal">
                “{r.quote}”
              </p>
              <p className="mt-4 text-sm text-charcoal-soft">
                {r.name} — {r.project}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section pb-24 text-center md:pb-28">
        <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-snug text-charcoal md:text-4xl">
          Ready to become our next story?
        </h2>
        <Link
          href="/contact"
          className="mt-10 inline-block rounded-full bg-charcoal px-8 py-3.5 text-sm uppercase tracking-widest-plus text-ivory transition-colors hover:bg-bronze"
        >
          Book a Consultation
        </Link>
      </section>
    </>
  );
}
