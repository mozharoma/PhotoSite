import { ensureFolderPath } from './_yandex.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  try {
    const { path } = req.body || {}
    if (!path || typeof path !== 'string') {
      res.status(400).json({ error: 'Поле path обязательно' })
      return
    }
    await ensureFolderPath(path)
    res.status(200).json({ ok: true })
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: err.message })
  }
}
