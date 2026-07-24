import { getUploadHref } from './_yandex.js'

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
    const { href, method } = await getUploadHref(path)
    res.status(200).json({ href, method: method || 'PUT' })
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: err.message })
  }
}
