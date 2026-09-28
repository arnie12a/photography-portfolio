import Head from "next/head"
import Link from "next/link"
import Image from "next/image"
import dynamic from "next/dynamic"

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
import continentalDivide from "../../public/places/colorado/continentalDivide.jpg"
import coupleOnTopOfGraysPeak from "../../public/places/colorado/coupleOnTopOfGraysPeak.jpg"
import grantCamille from "../../public/places/colorado/fallColors.jpg"
import gardenOfTheGods from "../../public/places/colorado/gardenOfTheGods.jpg"
import peopleOnGraysPeak from "../../public/places/colorado/peopleOnGraysPeak.jpg"
import fromGraysPeak from "../../public/places/colorado/fromGraysPeak.jpg"

// Load LightGallery only in the browser
const LightGallery = dynamic(
  () => import("lightgallery/react"),
  {
    ssr: false,
  }
)

const IMAGES = [
  {
    src: craterLakeHikeTwoLakesBelow,
    alt: "Two lakes below Crater Lake, Colorado",
    title: "Crater Lake Trail",
  },
  {
    src: blueLake,
    alt: "Blue Lake, Colorado",
    title: "Blue Lake",
  },
  {
    src: lakeBeforeBlueLake,
    alt: "Lake before Blue Lake, Colorado",
    title: "Blue Lake Trail",
  },
  {
    src: craterLake,
    alt: "Crater Lake, Colorado",
    title: "Crater Lake",
  },
  {
    src: mitchelLake,
    alt: "Mitchell Lake, Colorado",
    title: "Mitchell Lake",
  },
  
  {
    src: moose,
    alt: "Moose in Colorado",
    title: "Colorado Wildlife",
  },
  {
    src: jackHikingBuddy,
    alt: "Hiking in Colorado",
    title: "On the Trail",
  },
  {
    src: photosAtBlueLake,
    alt: "Blue Lake, Colorado",
    title: "Blue Lake",
  },
  {
    src: continentalDivide,
    alt: "Continental Divide, Colorado",
    title: "Continental Divide",  
  },
  {
    src: coupleOnTopOfGraysPeak,
    alt: "Grays Peak",
    title: "Grays Peak Summit",
  },
  {
    src: grantCamille,
    alt: "Fall Colors in Colorado",
    title: "Fall Colors",
  },
  {
    src: gardenOfTheGods,
    alt: "Garden of the Gods, Colorado",
    title: "Garden of the Gods",
  },
  {
    src: peopleOnGraysPeak,
    alt: "People on Grays Peak, Colorado",
    title: "Grays Peak Summit", 
  },
  {
    src: fromGraysPeak,
    alt: "View from Grays Peak, Colorado",
    title: "View from Grays Peak", 
  }
]

export default function ColoradoProject() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Head>
        <title>Colorado — Arnav Karnik Photography</title>

        <meta
          name="description"
          content="My collection of photos from Colorado"
        />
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
      <main className="pt-[150px] pb-32">
        {/* Title / Intro */}
        <section className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-16 grid grid-cols-1 items-end gap-8 md:grid-cols-[1fr_auto] md:mb-20">
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-stone-500">
                Colorado · United States
              </p>

              <h1 className="text-6xl font-light tracking-[-0.04em] text-stone-100 md:text-8xl">
                Colorado
              </h1>
            </div>

            <p className="max-w-xs pb-2 text-sm leading-7 text-stone-500 md:text-right">
              My collection of photos from Colorado
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-7xl px-4 md:px-8">
          <LightGallery
            speed={500}
            plugins={[lgThumbnail, lgZoom]}
            selector="a"
            closable={true}
            controls={true}
            counter={true}
            download={true}
            elementClassNames="
              grid
              grid-cols-1
              gap-5
              md:grid-cols-2
              md:gap-8
            "
          >
            {IMAGES.map((image, index) => (
              <a
                key={image.src.src}
                href={image.src.src}
                data-lg-size={`${image.src.width}-${image.src.height}`}
                className={`
                  group
                  block
                  cursor-pointer
                  overflow-hidden
                  rounded-xl
                  ${index === 0 ? "md:col-span-2" : ""}
                  ${
                    index === 3 || index === 6
                      ? "md:translate-y-10"
                      : ""
                  }
                `}
              >
                {/* Image */}
                <div
                  className={`
                    relative
                    overflow-hidden
                    rounded-xl
                    bg-stone-900
                    ${index === 0 ? "aspect-[16/8]" : ""}
                  `}
                >
                  {index === 0 ? (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 1200px"
                      placeholder="blur"
                      className="
                        object-cover
                        transition-transform
                        duration-700
                        ease-out
                        group-hover:scale-[1.025]
                      "
                    />
                  ) : (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      placeholder="blur"
                      className="
                        block
                        w-full
                        h-auto
                        object-cover
                        transition-transform
                        duration-700
                        ease-out
                        group-hover:scale-[1.025]
                      "
                    />
                  )}

                  {/* Hero gradient */}
                  {index === 0 && (
                    <div
                      className="
                        pointer-events-none
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/40
                        via-transparent
                        to-transparent
                      "
                    />
                  )}
                </div>

                {/* Image information */}
                <div className="mt-3 flex items-center justify-between px-1">
                  <span
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.28em]
                      text-stone-600
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-stone-700
                      transition-colors
                      group-hover:text-stone-400
                    "
                  >
                    {image.title}
                  </span>
                </div>
              </a>
            ))}
          </LightGallery>
        </section>

        {/* End of Project */}
        <section className="mx-auto mt-40 max-w-4xl px-6 text-center">
          <div className="mx-auto mb-8 h-px w-16 bg-stone-800" />

         

          <p className="mt-5 text-sm text-stone-500">
            Colorado · United States
          </p>
        </section>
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
