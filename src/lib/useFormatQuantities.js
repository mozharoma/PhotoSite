import { useMemo, useState } from 'react'
import { FORMATS } from '../data/pricing.js'

// Общая логика калькулятора: количество по каждому формату -> позиции заказа -> итог.
// Используется и на главной (демо-калькулятор), и на странице заказа (реальный расчёт).
export function useFormatQuantities() {
  const [quantities, setQuantities] = useState({})

  function setQuantity(formatId, qty) {
    const value = Math.max(0, Math.min(9999, Number(qty) || 0))
    setQuantities((prev) => ({ ...prev, [formatId]: value }))
  }

  const items = useMemo(
    () =>
      FORMATS.filter((f) => quantities[f.id] > 0).map((f) => ({
        ...f,
        qty: quantities[f.id],
        subtotal: quantities[f.id] * f.price,
      })),
    [quantities]
  )

  const total = useMemo(() => items.reduce((sum, item) => sum + item.subtotal, 0), [items])

  return { quantities, setQuantity, items, total }
}
