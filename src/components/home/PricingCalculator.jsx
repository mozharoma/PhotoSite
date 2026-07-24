import { Link } from 'react-router-dom'
import { FORMATS, formatPrice } from '../../data/pricing.js'
import { useFormatQuantities } from '../../lib/useFormatQuantities.js'

export default function PricingCalculator() {
  const { quantities, setQuantity, total } = useFormatQuantities()

  return (
    <section id="prices" className="section section--muted">
      <div className="container">
        <h2 className="section__title">Цены и форматы</h2>
        <p className="section__lead">Выберите количество, чтобы сразу увидеть примерную стоимость заказа.</p>

        <div className="calculator">
          <div className="calculator__list">
            {FORMATS.map((format) => (
              <div key={format.id} className="calculator__row">
                <div className="calculator__format">
                  <span className="calculator__label">{format.label}</span>
                  <span className="calculator__price">{formatPrice(format.price)} / фото</span>
                </div>
                <input
                  type="number"
                  min="0"
                  max="9999"
                  inputMode="numeric"
                  placeholder="0"
                  value={quantities[format.id] || ''}
                  onChange={(e) => setQuantity(format.id, e.target.value)}
                  aria-label={`Количество, ${format.label}`}
                />
              </div>
            ))}
          </div>

          <div className="calculator__summary">
            <div className="calculator__total">
              <span>Итого</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <Link to="/order" className="btn btn--primary">
              Перейти к оформлению
            </Link>
            <p className="calculator__note">Точная сумма пересчитывается на странице заказа.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
