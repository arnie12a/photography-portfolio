import Layout from "../components/Layout"
import PhotoGallery from "../components/PhotoGallery"

import { PORTFOLIO_IMAGES } from "../data/portfolio"

export default function MainPage() {
  return (
    <Layout>

      <div className="max-w-[1800px] mx-auto px-3 md:px-6 lg:px-10 py-5 md:py-8">

        <PhotoGallery images={PORTFOLIO_IMAGES} />

      </div>

    </Layout>
  )
}