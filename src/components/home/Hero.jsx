import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1>Печать фотографий с доставкой в ПВЗ рядом с домом</h1>
          <p className="hero__subtitle">
            Загрузите фото онлайн — распечатаем и доставим в пункт выдачи Ozon, Wildberries или
            «Пятёрочка». Без очередей и лишних поездок.
          </p>
          <div className="hero__actions">
            <Link to="/order" className="btn btn--primary btn--lg">
              Загрузить фото и оформить заказ
            </Link>
            <a href="#how" className="btn btn--ghost btn--lg">
              Как это работает
            </a>
          </div>
        </div>
        <div className="hero__art" aria-hidden="true">
          🖼️📷🖨️
        </div>
      </div>
    </section>
  )
}
