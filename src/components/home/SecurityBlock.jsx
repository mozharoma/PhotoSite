const POINTS = [
  { icon: '🔒', title: 'Не передаём третьим лицам', text: 'Ваши фотографии используются только для печати вашего заказа и никому не передаются.' },
  { icon: '☁️', title: 'Хранение на Яндекс.Диске', text: 'Файлы загружаются напрямую на защищённый Яндекс.Диск по зашифрованному соединению.' },
  { icon: '⏳', title: 'Срок хранения — 30 дней', text: 'После оформления заказа файлы автоматически удаляются через 30 дней.' },
]

export default function SecurityBlock() {
  return (
    <section id="security" className="section section--muted">
      <div className="container">
        <h2 className="section__title">Безопасность ваших фото</h2>
        <div className="security-grid">
          {POINTS.map((point) => (
            <div key={point.title} className="security-card">
              <div className="security-card__icon">{point.icon}</div>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
