import Head from "next/head"
import Link from "next/link"
import Image from "next/image"

import LightGallery from "lightgallery/react"

import lgThumbnail from "lightgallery/plugins/thumbnail"
import lgZoom from "lightgallery/plugins/zoom"

import "lightgallery/css/lightgallery.css"
import "lightgallery/css/lg-thumbnail.css"
import "lightgallery/css/lg-zoom.css"

import AndresMountains from "../../public/places/peru/AndresMountains.jpg"
import AquaCalientesFootyPitch from "../../public/places/peru/AquaCalientesFootyPitch.jpg"
import hikingGroupSalkantay from "../../public/places/peru/hikingGroupSalkantay.jpg"
import humantayHike from "../../public/places/peru/humantayHike.jpg"
import kaylemAndes from "../../public/places/peru/kaylemAndes.jpg"
import kaylemHiking from "../../public/places/peru/kaylemHiking.jpg"
import kaylemHumantay from "../../public/places/peru/kaylemHumantay.jpg"
import kaylemKeah from "../../public/places/peru/kaylemKeah.jpg"
import machuPiccu from "../../public/places/peru/machuPiccu.jpg"
import salkantay from "../../public/places/peru/salkantay.jpg"
import tobias from "../../public/places/peru/tobias.jpg"

const IMAGES = [
  {
    src: AndresMountains,
    alt: "Andes Mountains, Peru",
  },
  {
    src: AquaCalientesFootyPitch,
    alt: "Aguas Calientes football pitch, Peru",
  },
  {
    src: hikingGroupSalkantay,
    alt: "Hiking group on the Salkantay Trek",
  },
  {
    src: humantayHike,
    alt: "Humantay Lake hike, Peru",
  },
  {
    src: kaylemAndes,
    alt: "Kaylem in the Andes",
  },
  {
    src: kaylemHiking,
    alt: "Kaylem hiking the Salkantay Trek",
  },
  {
    src: kaylemHumantay,
    alt: "Kaylem at Humantay Lake",
  },
  {
    src: kaylemKeah,
    alt: "Kaylem and Keah in Peru",
  },
  {
    src: machuPiccu,
    alt: "Machu Picchu, Peru",
  },
  {
    src: salkantay,
    alt: "Salkantay Mountain, Peru",
  },
  {
    src: tobias,
    alt: "Tobias hiking in Peru",
  },
]

export default function Salkantay() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Head>
        <title>Salkantay — Arnav Karnik Photography</title>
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
          href="/stories"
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
          Salkantay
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
                key={image.src.src}
                href={image.src.src}
                className="
                  block
                  w-full
                  cursor-pointer
                  overflow-hidden
                  rounded-md
                  group
                "
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  className="
                    block
                    w-full
                    h-auto
                    rounded-md
                    transition-transform
                    duration-500
                    group-hover:scale-[1.02]
                  "
                  placeholder="blur"
                />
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