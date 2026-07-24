// Отправляет метаданные готового заказа (без файлов — они уже на Яндекс.Диске)
// на вебхук Make/n8n. Контракт JSON описан в README.md.
export async function submitOrderWebhook(payload) {
  const url = import.meta.env.VITE_WEBHOOK_URL

  if (!url) {
    console.warn(
      'VITE_WEBHOOK_URL не задан — заказ сохранён на Диске, но уведомление в Make/n8n не отправлено. ' +
        'Настройте .env, когда сценарий Make/n8n будет готов.'
    )
    return { orderNumber: payload.orderNumber, notified: false }
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error('Вебхук вернул ошибку при отправке данных заказа')
  }

  const data = await res.json().catch(() => ({}))
  return { orderNumber: data.orderNumber || payload.orderNumber, notified: true }
}
