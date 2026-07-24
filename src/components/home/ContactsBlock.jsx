export default function ContactsBlock() {
  return (
    <section id="contacts" className="section">
      <div className="container">
        <h2 className="section__title">Контакты</h2>
        {/* ⚠️ Замените на реальные контакты компании */}
        <div className="contacts-grid">
          <div className="contacts-card">
            <div className="contacts-card__label">Телефон</div>
            <a href="tel:+79000000000">+7 (900) 000-00-00</a>
          </div>
          <div className="contacts-card">
            <div className="contacts-card__label">E-mail</div>
            <a href="mailto:order@photoprint.example">order@photoprint.example</a>
          </div>
          <div className="contacts-card">
            <div className="contacts-card__label">Время работы</div>
            <span>Ежедневно 09:00–21:00</span>
          </div>
        </div>
      </div>
    </section>
  )
}
