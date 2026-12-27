import Image from "next/image"
import Link from "next/link"

import type { Project } from "../data/projects"

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <Link
      href={project.link}
      className="group block"
    >

      {/* PROJECT COVER */}
      <div className="relative aspect-[3/2] overflow-hidden bg-stone-900">

        <Image
          src={project.img}
          alt={project.title}
          fill
          placeholder="blur"
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

      </div>

      {/* PROJECT INFORMATION */}
      <div className="pt-4 pb-2">

        <h2 className="text-lg md:text-xl font-medium text-stone-200 group-hover:text-white transition">
          {project.title}
        </h2>

        <p className="mt-2 text-sm text-stone-500 leading-relaxed">
          {project.subtitle}
        </p>

      </div>

    </Link>
  )
}