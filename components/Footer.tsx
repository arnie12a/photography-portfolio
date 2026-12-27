export default function Footer() {
    return (
      <footer className="border-t border-stone-800 py-10 px-5 flex flex-col items-center gap-3">
  
        <span className="uppercase text-xs tracking-[0.25em] text-stone-400">
          Arnav Karnik Photography
        </span>
  
        <span className="text-xs text-stone-600">
          © {new Date().getFullYear()} All rights reserved.
        </span>
  
      </footer>
    )
  }