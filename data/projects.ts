import type { StaticImageData } from "next/image"

// import portraitsCover from "../public/places/chicago/lucasJac.jpg"
// import coloradoCover from "../public/stories/nationalParks/emeraldLake.png"

export interface Project {
  title: string
  subtitle: string
  img: StaticImageData
  link: string
}

export const PROJECTS: Project[] = [
  // {
  //   title: "Portrait Photography",
  //   subtitle: "A collection of my favorite portraits.",
  //   img: portraitsCover,
  //   link: "/projects/portraits",
  // },
  // {
  //   title: "Colorado",
  //   subtitle: "Photos of my time in the mountains of Colorado.",
  //   img: coloradoCover,
  //   link: "/projects/colorado",
  // },
]