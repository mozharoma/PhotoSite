import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__col">
          <div className="site-header__logo">🖼️ ФотоПечать</div>
          <p>Печать фотографий с доставкой в удобный пункт выдачи.</p>
        </div>

        <div className="site-footer__col">
          <h4>Контакты</h4>
          {/* ⚠️ Замените на реальные контакты компании */}
          <p>Телефон: +7 (900) 000-00-00</p>
          <p>E-mail: order@photoprint.example</p>
          <p>Ежедневно 09:00–21:00</p>
        </div>

        <div className="site-footer__col">
          <h4>Документы</h4>
          <p>
            <Link to="/privacy">Политика конфиденциальности</Link>
          </p>
          <p>
            <Link to="/offer">Публичная оферта</Link>
          </p>
        </div>
      </div>

      <div className="container site-footer__bottom">© {year} ФотоПечать. Все права защищены.</div>
    </footer>
  )
}
