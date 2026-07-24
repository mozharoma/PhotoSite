async function postJson(url, payload) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `Ошибка запроса к ${url}`)
  }
  return data
}

export async function ensureOrderFolder(folderPath) {
  await postJson('/api/create-order-folder', { path: folderPath })
}

function uploadFileToHref(href, file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', href)
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100))
    }
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve()
      else reject(new Error(`Не удалось загрузить файл «${file.name}» (код ${xhr.status})`))
    }
    xhr.onerror = () => reject(new Error(`Ошибка сети при загрузке файла «${file.name}»`))
    xhr.send(file)
  })
}

// Загружает один файл в папку заказа на Яндекс.Диске, сообщая прогресс 0–100 в onProgress.
// Возвращает путь файла на Диске (для передачи в вебхук).
export async function uploadOrderFile(folderPath, file, onProgress) {
  const filePath = `${folderPath}/${file.name}`
  const { href } = await postJson('/api/get-upload-url', { path: filePath })
  await uploadFileToHref(href, file, onProgress)
  return filePath
}
