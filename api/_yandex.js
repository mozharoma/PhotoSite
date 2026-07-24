const API_BASE = 'https://cloud-api.yandex.net/v1/disk/resources'

function authHeader() {
  const token = process.env.YANDEX_DISK_TOKEN
  if (!token) {
    const err = new Error('YANDEX_DISK_TOKEN не задан на сервере')
    err.statusCode = 500
    throw err
  }
  return `OAuth ${token}`
}

// Создаёт одну папку на Диске. 409 (уже существует) считается успехом.
export async function ensureFolder(path) {
  const url = `${API_BASE}?path=${encodeURIComponent(path)}`
  const res = await fetch(url, {
    method: 'PUT',
    headers: { Authorization: authHeader() },
  })
  if (res.status === 201 || res.status === 409) return
  const body = await res.text()
  const err = new Error(`Яндекс.Диск: не удалось создать папку "${path}" (${res.status}): ${body}`)
  err.statusCode = 502
  throw err
}

// Создаёт вложенные папки по одной, слева направо: "Заказы", "Заказы/2026-07-25", ...
export async function ensureFolderPath(fullPath) {
  const parts = fullPath.split('/').filter(Boolean)
  let current = ''
  for (const part of parts) {
    current = current ? `${current}/${part}` : part
    await ensureFolder(current)
  }
}

export async function getUploadHref(path) {
  const url = `${API_BASE}/upload?path=${encodeURIComponent(path)}&overwrite=false`
  const res = await fetch(url, {
    method: 'GET',
    headers: { Authorization: authHeader() },
  })
  if (!res.ok) {
    const body = await res.text()
    const err = new Error(`Яндекс.Диск: не удалось получить ссылку для загрузки "${path}" (${res.status}): ${body}`)
    err.statusCode = 502
    throw err
  }
  return res.json()
}
