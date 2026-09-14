import Head from "next/head"
import Link from "next/link"
import Image from "next/image"
import dynamic from "next/dynamic"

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

// Load LightGallery only in the browser.
// This prevents Next.js SSR from interfering with initialization.
const LightGallery = dynamic(
  () => import("lightgallery/react"),
  {
    ssr: false,
  }
)

const IMAGES = [
  {
    src: salkantay,
    alt: "Salkantay Mountain, Peru",
    title: "Salkantay Mountain",
  },
  {
    src: AndresMountains,
    alt: "Andes Mountains, Peru",
    title: "Andes Mountains",
  },
  {
    src: AquaCalientesFootyPitch,
    alt: "Aguas Calientes football pitch, Peru",
    title: "Aguas Calientes",
  },
  {
    src: hikingGroupSalkantay,
    alt: "Hiking group on the Salkantay Trek",
    title: "On the Trail",
  },
  {
    src: humantayHike,
    alt: "Humantay Lake hike, Peru",
    title: "Humantay Lake",
  },
  {
    src: kaylemAndes,
    alt: "Kaylem in the Andes",
    title: "The Andes",
  },
  {
    src: kaylemHiking,
    alt: "Kaylem hiking the Salkantay Trek",
    title: "Salkantay Trek",
  },
  {
    src: kaylemHumantay,
    alt: "Kaylem at Humantay Lake",
    title: "Humantay",
  },
  {
    src: kaylemKeah,
    alt: "Kaylem and Keah in Peru",
    title: "Along the Way",
  },
  {
    src: machuPiccu,
    alt: "Machu Picchu, Peru",
    title: "Machu Picchu",
  },
  
  {
    src: tobias,
    alt: "Tobias hiking in Peru",
    title: "The Journey",
  },
]

export default function Salkantay() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Head>
        <title>Salkantay — Arnav Karnik Photography</title>

        <meta
          name="description"
          content="A photographic story from the Salkantay Trek in Peru."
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
      <main className="pt-36 pb-32">
        {/* Title */}
        <section className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-16 grid grid-cols-1 items-end gap-8 md:grid-cols-[1fr_auto] md:mb-20">
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.45em] text-stone-500">
                Peru · Salkantay Trek
              </p>

              <h1 className="text-6xl font-light tracking-[-0.04em] text-stone-100 md:text-8xl">
                Salkantay Trek
              </h1>
            </div>

            <p className="max-w-xs pb-2 text-sm leading-7 text-stone-500 md:text-right">
              A collection of moments from the trail, the mountains, and the
              people encountered along the way.
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-7xl px-4 md:px-8">
          <LightGallery
            speed={500}
            plugins={[lgThumbnail, lgZoom]}
            elementClassNames="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8"
            selector="a"
            closable={true}
            controls={true}
            counter={true}
            download={true}
          >
            {IMAGES.map((image, index) => (
              <a
                key={image.src.src}
                href={image.src.src}
                data-lg-size={`${image.src.width}-${image.src.height}`}
                className={`
                  group block overflow-hidden
                  rounded-xl
                  ${
                    index === 0
                      ? "md:col-span-2"
                      : ""
                  }
                  ${
                    index === 3 || index === 6 || index === 9
                      ? "md:translate-y-10"
                      : ""
                  }
                `}
              >
                <div
                  className={`
                    relative overflow-hidden rounded-xl bg-stone-900
                    ${
                      index === 0
                        ? "aspect-[16/8]"
                        : ""
                    }
                  `}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    placeholder="blur"
                    fill={index === 0}
                    sizes={
                      index === 0
                        ? "(max-width: 768px) 100vw, 1200px"
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                    className={`
                      block w-full
                      transition-transform duration-700 ease-out
                      group-hover:scale-[1.025]
                      ${
                        index === 0
                          ? "object-cover"
                          : "h-auto object-cover"
                      }
                    `}
                  />

                  {index === 0 && (
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-stone-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-[10px] uppercase tracking-[0.2em] text-stone-700 transition-colors group-hover:text-stone-400">
                    {image.title}
                  </span>
                </div>
              </a>
            ))}
          </LightGallery>
        </section>

        {/* Ending */}
        <section className="mx-auto mt-40 max-w-4xl px-6 text-center">
          <div className="mx-auto mb-8 h-px w-16 bg-stone-800" />

          <p className="text-[10px] uppercase tracking-[0.45em] text-stone-600">
            End of story
          </p>

          <p className="mt-5 text-sm text-stone-500">
            Salkantay Trek · Peru
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-900 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <span className="text-[10px] uppercase tracking-[0.35em] text-stone-700">
            Arnav Karnik Photography
          </span>

          <Link
            href="/stories"
            className="text-[10px] uppercase tracking-[0.3em] text-stone-600 transition-colors hover:text-stone-300"
          >
            Back to stories
          </Link>
        </div>
      </footer>
    </div>
  )
}
