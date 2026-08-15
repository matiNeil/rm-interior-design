import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/site-data";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-beige-soft">
        <Image
          src={project.cover}
          alt={project.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <div>
          <p className="font-serif text-lg text-charcoal">{project.name}</p>
          <p className="mt-1 text-sm text-charcoal-soft">
            {project.location} — {project.type}
          </p>
        </div>
        <span className="text-sm uppercase tracking-widest-plus text-bronze opacity-0 transition-opacity group-hover:opacity-100">
          View
        </span>
      </div>
    </Link>
  );
}
