import { FORMATS, formatPrice } from '../../data/pricing.js'

export default function FormatQuantityPicker({ quantities, setQuantity, disabled }) {
  return (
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
            disabled={disabled}
            value={quantities[format.id] || ''}
            onChange={(e) => setQuantity(format.id, e.target.value)}
            aria-label={`Количество, ${format.label}`}
          />
        </div>
      ))}
    </div>
  )
}
