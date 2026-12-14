import { useEffect, useRef, useState } from 'react'

const links = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['expertise', 'Expertise'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

const Header = ({ name }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > 60)
      const height = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--scroll-progress', (height > 0 ? window.scrollY / height * 100 : 0) + '%')
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false)
      menuButton.current?.focus()
    }
  }

  return (
    <header className={isScrolled || isOpen ? 'site-header is-scrolled' : 'site-header'} onKeyDown={handleKeyDown}>
      <div className="header-inner container">
        <a className="brand" href="#top" aria-label={name + ', back to top'} onClick={() => setIsOpen(false)}>
          <span className="brand-name">{name}<small>Frontend Developer</small></span>
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle"
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className={isOpen ? 'menu-icon is-open' : 'menu-icon'} aria-hidden="true"><span /><span /></span>
        </button>
        <nav id="site-navigation" className={isOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
          {links.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setIsOpen(false)}>{label}</a>)}
          <a className="nav-resume" href="/Arun-Resume.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>Resume <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  )
}

export default Header
