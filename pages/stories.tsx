import Head from "next/head"
import Image from "next/image"
import Link from "next/link"
import { StaticImageData } from "next/image"

import parisBasketball from "../public/places/france/parisHoops.jpg"
import chicagoSkyline from "../public/places/chicago/chicagoSkyline.jpg"
import salkantay from "../public/places/peru/salkantay.jpg"

type Story = {
  title: string
  subtitle: string
  img: StaticImageData
  link: string
  location: string
}

export default function Stories() {
  const stories: Story[] = [
    {
      title: "Paris Basketball",
      subtitle:
        "It was an absolute dream hooping with the locals with the Eiffel Tower in the background.",
      img: parisBasketball,
      link: "/stories/parisBasketball",
      location: "Paris, France",
    },
    {
      title: "Chicago",
      subtitle: "My favorite places in the Windy City.",
      img: chicagoSkyline,
      link: "/stories/chicago",
      location: "Chicago, USA",
    },
    {
      title: "Salkantay Trek",
      subtitle: "Favorite photos from the Salkantay trek coming soon...",
      img: salkantay,
      link: "/stories/salkantay",
      location: "Peru",
    },
  ]

  const featuredStory = stories[0]
  const otherStories = stories.slice(1)

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Head>
        <title>Stories — Arnav Karnik Photography</title>
      </Head>

      {/* Header */}
      <header
        className="fixed top-0 left-0 w-full z-20 h-[90px] px-10
        bg-stone-950/80 backdrop-blur border-b border-stone-800
        flex items-center justify-between"
      >
        <span className="uppercase text-xl md:text-2xl font-semibold tracking-[0.35em] text-stone-300">
          Arnav Karnik Photography
        </span>

        <Link
          href="/"
          className="text-stone-300 hover:text-white text-sm tracking-wide
          border border-stone-700 px-4 py-1 rounded-lg
          hover:bg-stone-800 transition-all"
        >
          ← Back
        </Link>
      </header>

      <main className="pt-[140px] pb-32 px-6 md:px-12 max-w-6xl mx-auto">

        {/* Page Title */}
        <section className="mb-20 text-center">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
            Stories
          </h1>

          <p className="text-stone-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Check out my favorite adventures I have captured through my lens.
          </p>

          <div className="mt-10 h-[2px] w-24 bg-stone-700 mx-auto" />
        </section>

        {/* Featured Story */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-5">
            <span className="uppercase text-xs tracking-[0.3em] text-stone-500">
              Featured Story
            </span>

            <div className="h-px flex-1 bg-stone-800" />
          </div>

          <Link
            href={featuredStory.link}
            className="group grid lg:grid-cols-[1.6fr_0.8fr] border border-stone-800 rounded-lg overflow-hidden hover:border-stone-600 transition-all"
          >
            {/* Featured Image */}
            <div className="relative min-h-[400px] md:min-h-[520px] overflow-hidden">
              <Image
                src={featuredStory.img}
                alt={featuredStory.title}
                fill
                priority
                className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            {/* Featured Story Information */}
            <div className="p-8 md:p-10 flex flex-col justify-between bg-stone-950">
              <div>
                <p className="text-stone-500 text-xs uppercase tracking-[0.25em] mb-6">
                  {featuredStory.location}
                </p>

                <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight group-hover:text-white transition">
                  {featuredStory.title}
                </h2>

                <div className="h-px w-12 bg-stone-700 my-7" />

                <p className="text-stone-400 leading-relaxed">
                  {featuredStory.subtitle}
                </p>
              </div>

              <div className="mt-12 text-stone-500 text-xs tracking-widest uppercase group-hover:text-stone-300 transition">
                Read Story →
              </div>
            </div>
          </Link>
        </section>

        {/* More Stories Heading */}
        <section className="mb-12 flex items-end justify-between border-b border-stone-800 pb-5">
          <div>
            <p className="text-stone-500 uppercase tracking-[0.3em] text-xs mb-3">
              The Journal
            </p>

            <h2 className="text-3xl md:text-4xl font-light">
              More Stories
            </h2>
          </div>

          <span className="hidden md:block text-stone-600 text-xs tracking-widest uppercase">
            Places · People · Adventures
          </span>
        </section>

        {/* Other Stories */}
        <section className="space-y-24">
          {otherStories.map((story, index) => (
            <Link
              key={story.title}
              href={story.link}
              className="group block"
            >
              <article
                className={`grid md:grid-cols-2 gap-8 md:gap-14 items-center ${
                  index % 2 === 1
                    ? "md:[&>*:first-child]:order-2"
                    : ""
                }`}
              >
                {/* Image */}
                <div className="relative h-[340px] md:h-[420px] rounded-lg overflow-hidden border border-stone-800">
                  <Image
                    src={story.img}
                    alt={story.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Story Details */}
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <span className="text-stone-500 text-xs tracking-[0.25em] uppercase">
                      0{index + 2}
                    </span>

                    <div className="w-8 h-px bg-stone-700" />

                    <span className="text-stone-500 text-xs tracking-[0.2em] uppercase">
                      {story.location}
                    </span>
                  </div>

                  <h3 className="text-4xl md:text-5xl font-light tracking-tight group-hover:text-white transition">
                    {story.title}
                  </h3>

                  <p className="text-stone-400 mt-6 leading-relaxed max-w-md">
                    {story.subtitle}
                  </p>

                  <div className="mt-8 text-stone-500 text-xs tracking-widest uppercase group-hover:text-stone-300 transition">
                    Read Story →
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </section>

      </main>

      <footer className="h-[90px] flex justify-center items-center uppercase text-xs tracking-[0.3em] text-stone-600 border-t border-stone-800">
        Arnav Karnik Photography
      </footer>
    </div>
  )
}
