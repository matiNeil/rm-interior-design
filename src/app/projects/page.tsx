import Image from "next/image";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { brand, projects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Projects",
  description: `A selection of residential, commercial and hospitality interiors by ${brand.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative flex h-[50vh] min-h-[380px] items-end overflow-hidden bg-charcoal text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=2200&q=80&auto=format&fit=crop"
          alt="Styled bedroom interior with warm materials"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="section relative z-10 pb-16">
          <p className="text-xs uppercase tracking-widest-plus text-beige">
            Portfolio
          </p>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl">Projects</h1>
        </div>
      </section>

      <section className="section py-24 md:py-32">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} priority={i < 2} />
          ))}
        </div>
      </section>
    </>
  );
}
