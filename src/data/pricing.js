// ⚠️ Плейсхолдер-цены. Замените price на актуальные значения (в рублях за 1 фото).
export const FORMATS = [
  { id: '10x15', label: '10×15 см', price: 9 },
  { id: '13x18', label: '13×18 см', price: 19 },
  { id: '15x21', label: '15×21 см', price: 29 },
  { id: '20x30', label: '20×30 см', price: 79 },
  { id: '21x30', label: '21×30 см (А4)', price: 89 },
  { id: '30x40', label: '30×40 см', price: 179 },
]

export function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽'
}
