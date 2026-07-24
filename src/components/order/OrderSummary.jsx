import { formatPrice } from '../../data/pricing.js'

export default function OrderSummary({ items, total, filesCount }) {
  return (
    <div className="order-summary">
      <h3>Ваш заказ</h3>
      {items.length === 0 ? (
        <p className="order-summary__empty">Выберите формат и количество фото выше.</p>
      ) : (
        <ul className="order-summary__list">
          {items.map((item) => (
            <li key={item.id}>
              <span>
                {item.label} × {item.qty}
              </span>
              <span>{formatPrice(item.subtotal)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="order-summary__row">
        <span>Файлов загружено</span>
        <span>{filesCount}</span>
      </div>
      <div className="order-summary__total">
        <span>Итого</span>
        <strong>{formatPrice(total)}</strong>
      </div>
    </div>
  )
}
