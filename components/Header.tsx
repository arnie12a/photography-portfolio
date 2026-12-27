import Link from "next/link"
import { useRouter } from "next/router"
import { useState } from "react"

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/aboutme" },
]

export default function Header() {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === "/") return router.pathname === "/"

    return (
      router.pathname === href ||
      router.pathname.startsWith(`${href}/`)
    )
  }

  return (
    <header className="sticky top-0 z-50 bg-stone-950/95 backdrop-blur-md border-b border-stone-800">

      <div className="max-w-[1800px] mx-auto px-5 md:px-10 h-[85px] flex items-center justify-between">

        {/* WEBSITE TITLE */}
        <Link href="/" className="flex flex-col">

          <span className="text-lg md:text-xl font-semibold uppercase tracking-[0.2em] text-stone-100">
            Arnav Karnik
          </span>

          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-stone-500">
            Photography
          </span>

        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-stone-400">

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`transition hover:text-white ${
                isActive(link.href)
                  ? "text-white"
                  : "text-stone-400"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* SOCIAL LINKS */}
          <div className="flex items-center gap-5 border-l border-stone-800 pl-8">

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/arnavkarnikphotos"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:arnav.n.karnik@gmail.com"
              aria-label="Email"
              className="hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </a>

          </div>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-stone-300"
        >
          {menuOpen ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-6 h-6"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-6 h-6"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav className="md:hidden flex flex-col gap-5 px-5 py-6 border-t border-stone-800 text-sm text-stone-300">

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={
                isActive(link.href)
                  ? "text-white"
                  : "text-stone-400"
              }
            >
              {link.label}
            </Link>
          ))}

          <a
            href="https://www.instagram.com/arnavkarnikphotos"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a href="mailto:arnav.n.karnik@gmail.com">
            Email
          </a>

        </nav>
      )}

    </header>
  )
}