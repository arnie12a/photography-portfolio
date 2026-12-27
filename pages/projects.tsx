import Layout from "../components/Layout"
import ProjectCard from "../components/ProjectCard"

import { PROJECTS } from "../data/projects"

export default function Projects() {
  return (
    <Layout
      title="Projects | Arnav Karnik Photography"
      description="Selected photography projects by Arnav Karnik."
    >

      <div className="max-w-[1800px] mx-auto px-3 md:px-6 lg:px-10 py-8 md:py-12">

        {/* PAGE TITLE */}
        <div className="mb-8 md:mb-12">

          <h1 className="text-3xl md:text-4xl font-light tracking-wide text-stone-100">
            Projects
          </h1>

          <p className="mt-3 text-sm md:text-base text-stone-500">
            Selected collections and photography projects.
          </p>

        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 md:gap-y-14">

          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.link}
              project={project}
            />
          ))}

        </div>

      </div>

    </Layout>
  )
}