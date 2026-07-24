const STEPS = [
  { icon: '📤', title: 'Загрузите фото', text: 'Выберите формат, количество и загрузите JPG/PNG до 500 МБ каждое.' },
  { icon: '🧾', title: 'Оформите заказ', text: 'Укажите контакты и выберите удобный пункт выдачи.' },
  { icon: '🖨️', title: 'Мы печатаем', text: 'Готовим отпечатки и отправляем их в выбранный ПВЗ.' },
  { icon: '📦', title: 'Забираете рядом с домом', text: 'Получаете уведомление и забираете заказ в Ozon, WB или «Пятёрочке».' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="section">
      <div className="container">
        <h2 className="section__title">Как это работает</h2>
        <div className="steps-grid">
          {STEPS.map((step, i) => (
            <div key={step.title} className="step-card">
              <div className="step-card__icon">{step.icon}</div>
              <div className="step-card__num">Шаг {i + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
