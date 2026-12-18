import { useState } from 'react'

type SiteHeaderProps = {
  initials: string
}

const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Nossa história', href: '#historia' },
  { label: 'O evento', href: '#evento' },
  { label: 'Presentes', href: '#presentes' },
]

export function SiteHeader({ initials }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div className="demo-notice" role="note">
        <span className="demo-notice__dot" />
        Prévia com conteúdo demonstrativo · personalize antes de compartilhar
      </div>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Nosso Chá de Panela — início">
          <span className="brand__mark" aria-hidden="true">{initials}</span>
          <span className="brand__name">nosso chá <i>de panela</i></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          id="site-navigation"
          aria-label="Navegação principal"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#evento" onClick={() => setMenuOpen(false)}>
            Ver convite <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
    </>
  )
}
