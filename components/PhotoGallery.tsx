import Image from "next/image"
import type { StaticImageData } from "next/image"
import { useRef } from "react"

import type { LightGallery } from "lightgallery/lightgallery"
import LightGalleryComponent from "lightgallery/react"

import lgThumbnail from "lightgallery/plugins/thumbnail"
import lgZoom from "lightgallery/plugins/zoom"

interface PhotoGalleryProps {
  images: StaticImageData[]
}

export default function PhotoGallery({
  images,
}: PhotoGalleryProps) {

  const lightboxRef = useRef<LightGallery | null>(null)

  return (
    <>

      {/* RESPONSIVE MASONRY GRID */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 md:gap-4">

        {images.map((img, index) => (
          <button
            key={img.src}
            type="button"
            aria-label={`View photograph ${index + 1}`}
            onClick={() =>
              lightboxRef.current?.openGallery(index)
            }
            className="group relative block w-full mb-3 md:mb-4 break-inside-avoid overflow-hidden cursor-pointer text-left"
          >

            <Image
              src={img}
              alt={`Portfolio photograph ${index + 1}`}
              placeholder="blur"
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              priority={index < 3}
              className="block w-full h-auto transition-opacity duration-300 group-hover:opacity-80"
            />

          </button>
        ))}

      </div>

      {/* FULLSCREEN LIGHTBOX */}
      <LightGalleryComponent
        onInit={(ref) => {
          if (ref) {
            lightboxRef.current = ref.instance
          }
        }}
        download={false}
        speed={400}
        plugins={[lgThumbnail, lgZoom]}
        dynamic
        dynamicEl={images.map((img) => ({
          src: img.src,
          thumb: img.src,
          subHtml: "",
        }))}
      />

    </>
  )
}