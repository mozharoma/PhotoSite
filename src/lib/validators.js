export const MAX_FILE_SIZE = 500 * 1024 * 1024 // 500 МБ
export const ACCEPTED_TYPES = ['image/jpeg', 'image/png']

export function isValidName(value) {
  return value.trim().length >= 2
}

export function isValidPhone(value) {
  const digits = value.replace(/\D/g, '')
  return digits.length === 11
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function validateFile(file) {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return `Файл «${file.name}»: поддерживаются только JPG и PNG`
  }
  if (file.size > MAX_FILE_SIZE) {
    return `Файл «${file.name}»: размер превышает 500 МБ`
  }
  return null
}

export function formatPhoneInput(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (!digits) return ''
  let normalized = digits
  if (normalized[0] === '8') normalized = '7' + normalized.slice(1)
  if (normalized[0] !== '7') normalized = '7' + normalized

  const p1 = normalized.slice(1, 4)
  const p2 = normalized.slice(4, 7)
  const p3 = normalized.slice(7, 9)
  const p4 = normalized.slice(9, 11)

  let result = '+7'
  if (p1) result += ` (${p1}`
  if (p1.length === 3) result += ')'
  if (p2) result += ` ${p2}`
  if (p3) result += `-${p3}`
  if (p4) result += `-${p4}`
  return result
}
