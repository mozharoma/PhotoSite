function pad(n, len = 2) {
  return String(n).padStart(len, '0')
}

// Формат: YYYYMMDD-HHMMSS-XXXX (последние 4 цифры — случайные, для уникальности).
export function generateOrderNumber(date = new Date()) {
  const datePart = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`
  const timePart = `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
  const randomPart = pad(Math.floor(Math.random() * 10000), 4)
  return `${datePart}-${timePart}-${randomPart}`
}

// Путь для папки заказа на Яндекс.Диске: Заказы/YYYY-MM-DD/Заказ_№<номер>
export function buildOrderFolderPath(orderNumber, date = new Date()) {
  const isoDate = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
  return `Заказы/${isoDate}/Заказ_№${orderNumber}`
}
