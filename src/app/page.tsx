import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import {
  brand,
  process,
  projects,
  reviews,
  services,
  values,
} from "@/lib/site-data";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-charcoal text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2200&q=80&auto=format&fit=crop"
          alt="A minimal, light-filled interior living space"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-charcoal/40" />

        <div className="section relative z-10 w-full pb-20 pt-40">
          <p className="text-xs uppercase tracking-widest-plus text-beige">
            {brand.location}
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Interiors,
            <br />
            considered. Beautifully.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/80">
            {brand.subline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-full bg-ivory px-7 py-3 text-sm uppercase tracking-widest-plus text-charcoal transition-colors hover:bg-bronze hover:text-ivory"
            >
              View Our Projects
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-ivory/60 px-7 py-3 text-sm uppercase tracking-widest-plus transition-colors hover:border-ivory"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section py-24 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark md:col-span-3">
            About the Studio
          </p>
          <p className="font-serif text-2xl leading-relaxed text-charcoal md:col-span-7 md:text-3xl">
            {brand.name} is a contemporary interior design studio
            transforming homes into distinctive experiences.{" "}
            {brand.differentiator}
          </p>
        </div>
        <Link
          href="/about"
          className="mt-8 inline-block text-sm uppercase tracking-widest-plus text-bronze underline decoration-bronze/40 underline-offset-4 hover:decoration-bronze"
        >
          Our Story
        </Link>
      </section>

      {/* Featured projects */}
      <section className="section pb-24 md:pb-32">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
              Selected Work
            </p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="hidden text-sm uppercase tracking-widest-plus text-charcoal-soft hover:text-bronze md:inline-block"
          >
            All Projects →
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} priority={i === 0} />
          ))}
        </div>

        <Link
          href="/projects"
          className="mt-10 inline-block text-sm uppercase tracking-widest-plus text-bronze md:hidden"
        >
          All Projects →
        </Link>
      </section>

      {/* Services */}
      <section className="bg-charcoal py-24 text-ivory md:py-32">
        <div className="section">
          <p className="text-xs uppercase tracking-widest-plus text-beige">
            What We Do
          </p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl md:text-4xl">
            Services
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-8 border-t border-ivory/15 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.slug}
                className="border-b border-ivory/15 py-6"
              >
                <p className="font-serif text-xl">{service.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section py-24 md:py-32">
        <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
          Why {brand.shortName}
        </p>
        <h2 className="mt-3 max-w-xl font-serif text-3xl text-charcoal md:text-4xl">
          Design with intention, at every scale.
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
      </section>

      {/* Process teaser */}
      <section className="bg-beige-soft py-24 md:py-32">
        <div className="section">
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
            Our Process
          </p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl text-charcoal md:text-4xl">
            From first conversation to final styling.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step) => (
              <div key={step.step}>
                <p className="font-serif text-3xl text-bronze">{step.step}</p>
                <p className="mt-3 font-serif text-lg text-charcoal">
                  {step.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section py-24 md:py-32">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
              Client Words
            </p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl">
              Reviews
            </h2>
          </div>
          <Link
            href="/reviews"
            className="hidden text-sm uppercase tracking-widest-plus text-charcoal-soft hover:text-bronze md:inline-block"
          >
            All Reviews →
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
          {reviews.slice(0, 3).map((r) => (
            <div key={r.name} className="border-t border-line pt-6">
              <p className="font-serif text-lg leading-relaxed text-charcoal">
                “{r.quote}”
              </p>
              <p className="mt-4 text-sm text-charcoal-soft">
                {r.name} — {r.project}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/reviews"
          className="mt-10 inline-block text-sm uppercase tracking-widest-plus text-bronze md:hidden"
        >
          All Reviews →
        </Link>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-charcoal py-28 text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2000&q=80&auto=format&fit=crop"
          alt="Warm, styled bedroom interior"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="section relative z-10 text-center">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-snug md:text-5xl">
            Let&apos;s design a space that feels entirely yours.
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
