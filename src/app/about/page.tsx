import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { brand, values } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description: `The story, philosophy and team behind ${brand.name}.`,
};

const team = [
  {
    name: brand.founder,
    role: "Founder & Creative Director",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80&auto=format&fit=crop",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative flex h-[60vh] min-h-[420px] items-end overflow-hidden bg-charcoal text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2200&q=80&auto=format&fit=crop"
          alt="Studio workspace with material samples"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="section relative z-10 pb-16">
          <p className="text-xs uppercase tracking-widest-plus text-beige">
            About Us
          </p>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl">Our Story</h1>
        </div>
      </section>

      <section className="section py-24 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark md:col-span-3">
            The Studio
          </p>
          <div className="space-y-6 font-serif text-2xl leading-relaxed text-charcoal md:col-span-8 md:text-3xl">
            <p>
              {brand.name} was founded on a simple belief: a well-designed
              space should feel inevitable, not decorated — as though it
              could only ever have looked this way.
            </p>
            <p className="text-lg text-charcoal-soft md:text-xl">
              Based in {brand.location}, we work with homeowners, real
              estate investors and property developers on residential
              interiors — serving {brand.regionsServed.toLowerCase()}. From
              first consultation through to final styling, every space is
              thoughtfully curated to give it character, purpose and
              identity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-beige-soft py-24 md:py-32">
        <div className="section">
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
            Design Philosophy
          </p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl text-charcoal md:text-4xl">
            Values that shape every project.
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title}>
                <p className="font-serif text-lg text-charcoal">
                  {value.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-24 md:py-32">
        <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
          The Team
        </p>
        <h2 className="mt-3 max-w-xl font-serif text-3xl text-charcoal md:text-4xl">
          The people behind the work.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {team.map((member) => (
            <div key={member.name}>
              <div className="relative aspect-[4/5] overflow-hidden bg-beige-soft">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 font-serif text-lg text-charcoal">
                {member.name}
              </p>
              <p className="mt-1 text-sm text-charcoal-soft">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-charcoal py-24 text-ivory md:py-28">
        <div className="section text-center">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-snug md:text-4xl">
            Ready to talk about your project?
          </h2>
          <Link
            href="/contact"
            className="mt-10 inline-block rounded-full bg-ivory px-8 py-3.5 text-sm uppercase tracking-widest-plus text-charcoal transition-colors hover:bg-bronze hover:text-ivory"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
