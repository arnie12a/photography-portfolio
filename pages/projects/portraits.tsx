// import Head from "next/head"
// import Image from "next/image"
// import Link from "next/link"

// // Import your portraits
// import keitlin from "../../public/places/chicago/keitlin.jpg"
// import lucas from "../../public/places/chicago/lucasDinner1.jpg"
// import ugoPrecious from "../../public/places/chicago/ugoPrecious.jpg"
// import mudathiru from "../../public/places/chicago/mudathiru.jpg"
// import pipeline from "../../public/places/hawaii/pipeline.jpg"
// import tantalusLookout from "../../public/places/hawaii/tantalusLookout.jpg"
// import ashwini from "../../public/places/mexico/ashwini.jpg"
// import davidNotebooks from "../../public/places/mexico/davidNotebooks.jpg"
// import lifonso from "../../public/places/portugal/lifonso.jpg"
// import lucasJac from "../../public/places/chicago/lucasJac.jpg"
// import kaylem from "../../public/places/peru/kaylemCat.jpg"
// import kaylemKeah from "../../public/places/peru/kaylemKeah.jpg"
// import meganAndrewRainier from "../../public/stories/nationalParks/meganAndrewRainier.jpg"

// const portraits = [
//   {
//     src: keitlin,
//     alt: "Keitlin with Dogs",
//     title: "Keitlin",
//     description:
//       "Here is a portrait of Keitlin with a puppy she was fostering since the shelter was overwhelmed with puppies.",
//   },
//   {
//     src: lucas,
//     alt: "Lucas Portrait",
//     title: "Chef Ho",
//     description:
//       "Lucas preparing a feast for me.",
//   },
//   {
//     src: ugoPrecious,
//     alt: "Ugo & Precious Portrait",
//     title: "Ugo & Precious",
//     description:
//       "My first ever wedding photoshoot!",
//   },
//   {
//     src: mudathiru,
//     alt: "Mudathiru Portrait",
//     title: "Mudathiru",
//     description:
//       "He wanted a headshot for a while and I was happy to oblige.",
//   },
//   {
//     src: pipeline,
//     alt: "Pipeline Portrait",
//     title: "Pipeline Surfer",
//     description:
//       "His dream is pipeline.",
//   },
//   {
//     src: kaylem,
//     alt: "Kaylem",
//     title: "Kaylem",
//     description:
//       "Had to say Hi to a stray cat in Peru.",
//   },
//   {
//     src: meganAndrewRainier,
//     alt: "Megan & Andrew Portrait",
//     title: "Megan & Andrew",
//     description:
//       "Enjoying the mountains while hiking the skyline loop trail in Mount Rainier National Park, Washington.",
//   },
//   {
//     src: tantalusLookout,
//     alt: "Tantalus Lookout Portrait",
//     title: "Tantalus Lookout",
//     description:
//       "Lookout from above Oahu, Hawaii.",
//   },
//   {
//     src: ashwini,
//     alt: "Ashwini Portrait",
//     title: "Ashwini",
//     description:
//       "My mother in Mexico City, Mexico.",
//   },
//   {
//     src: davidNotebooks,
//     alt: "David with Notebooks Portrait",
//     title: "David",
//     description:
//       "When in Mexico City you have to buy one of his notebooks. He makes them himself and they are beautiful.",
//   },
//   {
//     src: kaylemKeah,
//     alt: "Kaylem & Keah Portrait",
//     title: "Kaylem & Keah",
//     description:
//       "Taking on the Salkantay trek in Peru.",
//   },
//   {
//     src: lifonso,
//     alt: "Lifonso Portrait",
//     title: "Lifonso",
//     description:
//       "If you every visit Lisbon, Portugal, you let Lifonso take you around the city. ",
//   },  
//   {
//     src: lucasJac,
//     alt: "Lucas & Jac",
//     title: "Lucas + Jac",
//     description:
//       "Here are my buddies from college",
//   }, 
// ]

// export default function Portraits() {
//   return (
//     <div className="min-h-screen bg-stone-950 text-stone-200">
//       <Head>
//         <title>Portrait Gallery — Arnav Karnik Photography</title>
//       </Head>

//       {/* Header */}
//       <header className="fixed top-0 left-0 w-full z-20 h-[90px] px-10 
//         bg-stone-950/80 backdrop-blur border-b border-stone-800 
//         flex items-center justify-between">

//         <span className="uppercase text-xl md:text-2xl font-semibold tracking-[0.35em] text-stone-300">
//           Arnav Karnik Photography
//         </span>

//         <Link
//           href="/projects"
//           className="text-stone-300 hover:text-white text-sm tracking-wide 
//             border border-stone-700 px-4 py-1 rounded-lg 
//             hover:bg-stone-800 transition-all"
//         >
//           ← Back
//         </Link>
//       </header>

//       <main className="pt-[120px] pb-32 max-w-5xl mx-auto px-6">
//   <h1 className="text-center text-5xl md:text-6xl font-light tracking-tight mb-20">
//     Portraits
//   </h1>

//   <div className="space-y-32">
//     {portraits.map((p, i) => (
//       <section
//         key={i}
//         className={`
//           flex flex-col 
//           ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}
//           items-center gap-12
//         `}
//       >
//         {/* Image */}
//         <div className="w-full md:w-2/3">
//           <div className="relative overflow-hidden rounded-2xl shadow-xl">
//           <Image
//   src={p.src}
//   alt={p.alt}
//   className={
//     `object-cover w-full transition-transform duration-[1200ms] hover:scale-105 ` +
//     (p.src.width > p.src.height
//       ? "h-[450px] md:h-[550px]"   // horizontal photos
//       : "h-[650px] md:h-[800px]")  // vertical photos
//   }
// />

//           </div>
//         </div>

//         {/* Text */}
//         <div className="w-full md:w-1/3">
//           <h2 className="text-3xl font-light tracking-tight mb-4">
//             {p.title}
//           </h2>
//           <p className="text-stone-400 leading-relaxed text-sm mb-6">
//             {p.description}
//           </p>
//           <div className="h-[2px] w-20 bg-stone-700"></div>
//         </div>
//       </section>
//     ))}
//   </div>
// </main>


//       <footer className="h-[90px] flex justify-center items-center uppercase text-xs tracking-[0.3em] text-stone-600 border-t border-stone-800">
//         Arnav Karnik Photography
//       </footer>
//     </div>
//   )
// }
import Head from "next/head"
import Image from "next/image"
import Link from "next/link"
import LightGallery from "lightgallery/react"

import "lightgallery/css/lightgallery.css"

import keitlin from "../../public/places/chicago/keitlin.jpg"
import lucas from "../../public/places/chicago/lucasDinner1.jpg"
import ugoPrecious from "../../public/places/chicago/ugoPrecious.jpg"
import mudathiru from "../../public/places/chicago/mudathiru.jpg"
import pipeline from "../../public/places/hawaii/pipeline.jpg"
import tantalusLookout from "../../public/places/hawaii/tantalusLookout.jpg"
import ashwini from "../../public/places/mexico/ashwini.jpg"
import davidNotebooks from "../../public/places/mexico/davidNotebooks.jpg"
import lifonso from "../../public/places/portugal/lifonso.jpg"
import lucasJac from "../../public/places/chicago/lucasJac.jpg"
import kaylem from "../../public/places/peru/kaylemCat.jpg"
import kaylemKeah from "../../public/places/peru/kaylemKeah.jpg"
import meganAndrewRainier from "../../public/stories/nationalParks/meganAndrewRainier.jpg"

const portraits = [
  {
    src: keitlin,
    alt: "Keitlin with Dogs",
    title: "Keitlin",
    description:
      "Here is a portrait of Keitlin with a puppy she was fostering since the shelter was overwhelmed with puppies.",
  },
  {
    src: lucas,
    alt: "Lucas Portrait",
    title: "Chef Ho",
    description: "Lucas preparing a feast for me.",
  },
  {
    src: ugoPrecious,
    alt: "Ugo & Precious Portrait",
    title: "Ugo & Precious",
    description: "My first ever wedding photoshoot!",
  },
  {
    src: mudathiru,
    alt: "Mudathiru Portrait",
    title: "Mudathiru",
    description: "He wanted a headshot for a while and I was happy to oblige.",
  },
  {
    src: pipeline,
    alt: "Pipeline Portrait",
    title: "Pipeline Surfer",
    description: "His dream is pipeline.",
  },
  {
    src: kaylem,
    alt: "Kaylem",
    title: "Kaylem",
    description: "Had to say Hi to a stray cat in Peru.",
  },
  {
    src: meganAndrewRainier,
    alt: "Megan & Andrew Portrait",
    title: "Megan & Andrew",
    description:
      "Enjoying the mountains while hiking the Skyline Loop Trail in Mount Rainier National Park, Washington.",
  },
  {
    src: tantalusLookout,
    alt: "Tantalus Lookout Portrait",
    title: "Tantalus Lookout",
    description: "Lookout from above Oahu, Hawaii.",
  },
  {
    src: ashwini,
    alt: "Ashwini Portrait",
    title: "Ashwini",
    description: "My mother in Mexico City, Mexico.",
  },
  {
    src: davidNotebooks,
    alt: "David with Notebooks Portrait",
    title: "David",
    description:
      "When in Mexico City you have to buy one of his notebooks. He makes them himself and they are beautiful.",
  },
  {
    src: kaylemKeah,
    alt: "Kaylem & Keah Portrait",
    title: "Kaylem & Keah",
    description: "Taking on the Salkantay trek in Peru.",
  },
  {
    src: lifonso,
    alt: "Lifonso Portrait",
    title: "Lifonso",
    description:
      "If you ever visit Lisbon, Portugal, you let Lifonso take you around the city.",
  },
  {
    src: lucasJac,
    alt: "Lucas & Jac",
    title: "Lucas + Jac",
    description: "Here are my buddies from college.",
  },
]

export default function Portraits() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Head>
        <title>Portrait Gallery — Arnav Karnik Photography</title>
        <meta
          name="description"
          content="Portrait photography by Arnav Karnik."
        />
      </Head>

      {/* Header */}
      <header
        className="
          fixed top-0 left-0 z-50 w-full
          h-[80px] md:h-[90px]
          px-5 md:px-10
          bg-stone-950/85
          backdrop-blur-md
          border-b border-stone-800
          flex items-center justify-between
        "
      >
        <span
          className="
            uppercase
            text-sm md:text-xl
            font-semibold
            tracking-[0.2em] md:tracking-[0.35em]
            text-stone-300
          "
        >
          Arnav Karnik Photography
        </span>

        <Link
          href="/projects"
          className="
            text-stone-300 hover:text-white
            text-sm
            tracking-wide
            border border-stone-700
            px-3 md:px-4
            py-1.5 md:py-2
            rounded-lg
            hover:bg-stone-800
            transition-all
          "
        >
          ← Back
        </Link>
      </header>

      {/* Main */}
      <main className="pt-[115px] md:pt-[130px] pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <h1
            className="
              text-center
              text-4xl md:text-5xl lg:text-6xl
              font-light
              tracking-tight
              mb-12 md:mb-20
            "
          >
            Portraits
          </h1>

          <LightGallery
  speed={500}
  mode="lg-fade"
  download={false}
  counter={true}
  closable={true}
  escKey={true}
  keyPress={true}
  swipeToClose={true}
  mousewheel={true}

  // Tell LightGallery what elements are clickable slides
  selector=".gallery-item"
>
  <div
    className="
      columns-1
      sm:columns-2
      lg:columns-3
      gap-5 md:gap-7
    "
  >
    {portraits.map((p, i) => (
      <a
        key={i}

        // LightGallery now knows this is a slide
        className="
          gallery-item
          group
          relative
          block
          mb-5 md:mb-7
          overflow-hidden
          rounded-xl
          break-inside-avoid
          cursor-zoom-in
          bg-stone-900
        "

        // IMPORTANT: LightGallery uses data-src
        data-src={p.src.src}

        // Lightbox caption
        data-sub-html={`
          <div>
            <h4>${p.title}</h4>
            <p>${p.description}</p>
          </div>
        `}
      >
        <Image
          src={p.src}
          alt={p.alt}
          width={p.src.width}
          height={p.src.height}
          sizes="
            (max-width: 640px) 100vw,
            (max-width: 1024px) 50vw,
            33vw
          "
          className="
            w-full
            h-auto
            block
            transition-transform
            duration-[1200ms]
            ease-out
            group-hover:scale-[1.03]
          "
        />

        {/* Dark overlay */}
        <div
          className="
            absolute inset-0
            bg-black/0
            group-hover:bg-black/20
            transition-all duration-500
          "
        />

        {/* Title */}
        <div
          className="
            absolute
            bottom-0 left-0 right-0
            p-5
            opacity-0
            translate-y-3
            group-hover:opacity-100
            group-hover:translate-y-0
            transition-all duration-500
          "
        >
          <h2
            className="
              text-lg md:text-xl
              font-light
              tracking-wide
              text-white
              drop-shadow-lg
            "
          >
            {p.title}
          </h2>
        </div>
      </a>
    ))}
  </div>
</LightGallery>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="
          min-h-[90px]
          flex justify-center items-centerz
          px-5
          uppercase
          text-[10px] md:text-xs
          tracking-[0.3em]
          text-stone-600
          border-t border-stone-800
          text-center
        "
      >
        Arnav Karnik Photography
      </footer>
    </div>
  )
}