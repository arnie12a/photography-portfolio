import Head from "next/head"
import type { ReactNode } from "react"

import Header from "./Header"
import Footer from "./Footer"

interface LayoutProps {
  children: ReactNode
  title?: string
  description?: string
}

export default function Layout({
  children,
  title = "Arnav Karnik | Photography",
  description = "Sports and documentary photography by Arnav Karnik.",
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-stone-950 text-stone-200">

      <Head>
        <title>{title}</title>

        <meta
          name="description"
          content={description}
        />

        <link rel="icon" href="/camera.png" />
      </Head>

      <Header />

      <main className="flex-1 w-full">
        {children}
      </main>

      <Footer />

    </div>
  )
}