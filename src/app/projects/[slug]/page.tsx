import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/site-data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.concept,
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const more = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="relative flex h-[70vh] min-h-[480px] items-end overflow-hidden bg-charcoal text-ivory">
        <Image
          src={project.cover}
          alt={project.name}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="section relative z-10 pb-16">
          <p className="text-xs uppercase tracking-widest-plus text-beige">
            {project.type} — {project.location} — {project.year}
          </p>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl">
            {project.name}
          </h1>
        </div>
      </section>

      <section className="section py-24 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark md:col-span-3">
            Design Concept
          </p>
          <p className="font-serif text-2xl leading-relaxed text-charcoal md:col-span-7 md:text-3xl">
            {project.concept}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-12">
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark md:col-span-3">
            Materials
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-7">
            {project.materials.map((material) => (
              <span
                key={material}
                className="rounded-full border border-line px-4 py-1.5 text-sm text-charcoal-soft"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section pb-24 md:pb-32">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {project.gallery.map((image, i) => (
            <div
              key={image}
              className={`relative aspect-[4/5] overflow-hidden bg-beige-soft ${
                i === 0 ? "sm:col-span-2 sm:aspect-[16/9]" : ""
              }`}
            >
              <Image
                src={image}
                alt={`${project.name} — view ${i + 1}`}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-beige-soft py-24 md:py-32">
        <div className="section">
          <p className="text-xs uppercase tracking-widest-plus text-bronze-dark">
            More Work
          </p>
          <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl">
            Other Projects
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section py-24 text-center md:py-28">
        <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-snug text-charcoal md:text-4xl">
          Have a project in mind like this one?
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
