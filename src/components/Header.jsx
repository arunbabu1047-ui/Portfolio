import { useRef, useState } from 'react'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['tools', 'Tools'],
  ['languages', 'Languages'],
  ['contact', 'Contact'],
]

const Header = ({ name }) => {
  const [isOpen, setIsOpen] = useState(false)
  const menuButton = useRef(null)

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && isOpen && menuButton.current?.getClientRects().length) {
      setIsOpen(false)
      menuButton.current.focus()
    }
  }

  return (
    <header
      className="page-gutter relative z-20 mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 py-5 sm:py-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-6"
      onKeyDown={handleKeyDown}
    >
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Portfolio</p>
        <p className="text-lg font-semibold text-white wrap-anywhere">{name}</p>
      </div>

      <button
        ref={menuButton}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/20 lg:hidden"
        aria-expanded={isOpen}
        aria-controls="portfolio-navigation"
      >
        <span aria-hidden="true" className="text-lg leading-none">
          {isOpen ? '×' : '≡'}
        </span>
        Menu
      </button>

      <nav
        id="portfolio-navigation"
        aria-label="Portfolio"
        className={(isOpen ? 'grid ' : 'hidden ') + 'col-span-2 mt-4 grid-cols-2 gap-x-2 rounded-2xl border border-white/10 bg-slate-900/95 p-2 text-sm text-slate-300 lg:col-span-1 lg:mt-0 lg:flex lg:flex-wrap lg:justify-center lg:gap-x-3 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0'}
      >
        {links.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setIsOpen(false)}
            className="flex min-h-11 items-center rounded-lg px-2 wrap-anywhere transition hover:bg-white/10 hover:text-white"
          >
            {label}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        className="hidden min-h-11 items-center rounded-full border border-white/15 bg-white/10 px-5 text-sm whitespace-nowrap text-white transition hover:border-white/40 hover:bg-white/20 lg:inline-flex"
      >
        Let&apos;s Talk
      </a>
    </header>
  )
}

export default Header
