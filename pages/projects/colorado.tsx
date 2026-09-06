import Head from "next/head"
import Link from "next/link"
import Image from "next/image"

import LightGallery from "lightgallery/react"

import lgThumbnail from "lightgallery/plugins/thumbnail"
import lgZoom from "lightgallery/plugins/zoom"

import "lightgallery/css/lightgallery.css"
import "lightgallery/css/lg-thumbnail.css"
import "lightgallery/css/lg-zoom.css"

import blueLake from "../../public/places/colorado/blueLake.jpg"
import lakeBeforeBlueLake from "../../public/places/colorado/lakeBeforeBlueLake.jpg"
import craterLake from "../../public/places/colorado/craterLake.jpg"
import mitchelLake from "../../public/places/colorado/mitchelLake.jpg"
import craterLakeHikeTwoLakesBelow from "../../public/places/colorado/craterLakeHikeTwoLakesBelow.jpg"
import moose from "../../public/places/colorado/moose.jpg"
import jackHikingBuddy from "../../public/places/colorado/jackHikingBuddy.jpg"
import photosAtBlueLake from "../../public/places/colorado/photosAtBlueLake.jpg"

const IMAGES = [
  {
    src: blueLake.src,
    alt: "Blue Lake, Colorado",
  },
  {
    src: lakeBeforeBlueLake.src,
    alt: "Lake before Blue Lake, Colorado",
  },
  {
    src: craterLake.src,
    alt: "Crater Lake, Colorado",
  },
  {
    src: mitchelLake.src,
    alt: "Mitchel Lake, Colorado",
  },
  {
    src: craterLakeHikeTwoLakesBelow.src,
    alt: "Two lakes below Crater Lake, Colorado",
  },
  {
    src: moose.src,
    alt: "Moose in Colorado",
  },
  {
    src: jackHikingBuddy.src,
    alt: "Hiking in Colorado",
  },
  {
    src: photosAtBlueLake.src,
    alt: "Blue Lake, Colorado",
  },
]

export default function ColoradoProject() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Head>
        <title>Colorado — Arnav Karnik Photography</title>
      </Head>

      {/* Header */}
      <header
        className="
          fixed top-0 left-0 w-full z-20
          h-[90px]
          px-6 md:px-10
          bg-stone-950/80
          backdrop-blur
          border-b border-stone-800
          flex items-center justify-between
        "
      >
        <span
          className="
            uppercase
            text-sm md:text-xl
            font-semibold
            tracking-[0.25em] md:tracking-[0.35em]
            text-stone-300
          "
        >
          Arnav Karnik Photography
        </span>

        <Link
          href="/projects"
          className="
            text-stone-300
            hover:text-white
            text-sm
            tracking-wide
            border border-stone-700
            px-4 py-2
            rounded-lg
            hover:bg-stone-800
            transition-all
          "
        >
          ← Back
        </Link>
      </header>

      {/* Main */}
      <main className="pt-[130px] pb-32 w-full">
        <h1
          className="
            text-5xl md:text-6xl
            font-light
            tracking-tight
            mb-12
            text-center
          "
        >
          Colorado
        </h1>

        {/* Gallery */}
        <div className="px-4 md:px-8 lg:px-12">
          <LightGallery
            speed={500}
            plugins={[lgThumbnail, lgZoom]}
            elementClassNames="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-4
              md:gap-6
              items-start
            "
          >
            {IMAGES.map((image) => (
              <a
                key={image.src}
                href={image.src}
                className="
                  block
                  w-full
                  cursor-pointer
                  overflow-hidden
                  rounded-md
                  group
                "
              >
                <div className="relative w-full">
                <Image
  src={image.src}
  alt={image.alt}
  width={1600}
  height={1200}
  className="
    block
    w-full
    h-auto
    rounded-md
    transition-transform
    duration-500
    group-hover:scale-[1.02]
  "
/>
                </div>
              </a>
            ))}
          </LightGallery>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="
          h-[90px]
          flex
          justify-center
          items-center
          uppercase
          text-xs
          tracking-[0.3em]
          text-stone-600
          border-t
          border-stone-800
        "
      >
        Arnav Karnik Photography
      </footer>
    </div>
  )
}