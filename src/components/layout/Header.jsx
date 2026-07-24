import { useState } from 'react'
import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { href: '/#how', label: 'Как это работает' },
  { href: '/#prices', label: 'Цены' },
  { href: '/#pvz', label: 'Пункты выдачи' },
  { href: '/#faq', label: 'Вопросы' },
  { href: '/#contacts', label: 'Контакты' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" onClick={() => setMenuOpen(false)}>
          🖼️ ФотоПечать
        </Link>

        <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <Link to="/order" className="btn btn--primary site-nav__cta" onClick={() => setMenuOpen(false)}>
            Оформить заказ
          </Link>
        </nav>

        <button
          className="site-header__burger"
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
