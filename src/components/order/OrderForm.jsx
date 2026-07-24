import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UploadDropzone from './UploadDropzone.jsx'
import FilePreviewList from './FilePreviewList.jsx'
import FormatQuantityPicker from './FormatQuantityPicker.jsx'
import PvzSelect from './PvzSelect.jsx'
import OrderSummary from './OrderSummary.jsx'
import { useFormatQuantities } from '../../lib/useFormatQuantities.js'
import { generateOrderNumber, buildOrderFolderPath } from '../../lib/orderNumber.js'
import { ensureOrderFolder, uploadOrderFile } from '../../lib/yandexUpload.js'
import { submitOrderWebhook } from '../../lib/webhook.js'
import { isValidName, isValidPhone, isValidEmail, formatPhoneInput } from '../../lib/validators.js'
import { PVZ_LIST } from '../../data/pvz.js'

let idCounter = 0
function nextId() {
  idCounter += 1
  return `f${idCounter}`
}

export default function OrderForm() {
  const navigate = useNavigate()
  const { quantities, setQuantity, items, total } = useFormatQuantities()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [pvzId, setPvzId] = useState('')
  const [agree, setAgree] = useState(false)

  const [fileEntries, setFileEntries] = useState([])
  const [uploadErrors, setUploadErrors] = useState([])

  const [errors, setErrors] = useState({})
  const [globalError, setGlobalError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [stage, setStage] = useState('idle') // idle | folder | uploading | notifying

  const [orderNumber, setOrderNumber] = useState(null)
  const [folderPath, setFolderPath] = useState(null)

  function handleFilesAdded(newFiles) {
    setUploadErrors([])
    const entries = newFiles.map((file) => ({
      id: nextId(),
      file,
      previewUrl: URL.createObjectURL(file),
      status: 'pending',
      progress: 0,
      error: null,
      diskPath: null,
    }))
    setFileEntries((prev) => [...prev, ...entries])
  }

  function removeFile(id) {
    setFileEntries((prev) => {
      const entry = prev.find((e) => e.id === id)
      if (entry) URL.revokeObjectURL(entry.previewUrl)
      return prev.filter((e) => e.id !== id)
    })
  }

  async function uploadEntry(entry, folder) {
    setFileEntries((prev) =>
      prev.map((e) => (e.id === entry.id ? { ...e, status: 'uploading', progress: 0, error: null } : e))
    )
    try {
      const diskPath = await uploadOrderFile(folder, entry.file, (pct) => {
        setFileEntries((prev) => prev.map((e) => (e.id === entry.id ? { ...e, progress: pct } : e)))
      })
      setFileEntries((prev) =>
        prev.map((e) => (e.id === entry.id ? { ...e, status: 'done', progress: 100, diskPath } : e))
      )
      return { id: entry.id, ok: true, diskPath }
    } catch (err) {
      setFileEntries((prev) => prev.map((e) => (e.id === entry.id ? { ...e, status: 'error', error: err.message } : e)))
      return { id: entry.id, ok: false, error: err.message }
    }
  }

  async function retryFile(id) {
    if (!folderPath) return
    const entry = fileEntries.find((e) => e.id === id)
    if (entry) await uploadEntry(entry, folderPath)
  }

  function validate() {
    const errs = {}
    if (!isValidName(name)) errs.name = 'Введите имя и фамилию'
    if (!isValidPhone(phone)) errs.phone = 'Введите корректный номер телефона'
    if (!isValidEmail(email)) errs.email = 'Введите корректный e-mail'
    if (!pvzId) errs.pvz = 'Выберите пункт выдачи'
    if (items.length === 0) errs.items = 'Выберите хотя бы один формат и количество'
    if (fileEntries.length === 0) errs.files = 'Загрузите хотя бы одно фото'
    if (!agree) errs.agree = 'Необходимо согласие с офертой и политикой конфиденциальности'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setGlobalError(null)
    setSubmitting(true)

    try {
      let orderNum = orderNumber
      let folder = folderPath
      if (!orderNum) {
        orderNum = generateOrderNumber()
        folder = buildOrderFolderPath(orderNum)
        setOrderNumber(orderNum)
        setFolderPath(folder)
      }

      setStage('folder')
      await ensureOrderFolder(folder)

      setStage('uploading')
      const pending = fileEntries.filter((entry) => entry.status !== 'done')
      const results = await Promise.all(pending.map((entry) => uploadEntry(entry, folder)))

      if (results.some((r) => !r.ok)) {
        setGlobalError('Не все файлы удалось загрузить. Повторите загрузку отмеченных файлов и нажмите «Оформить заказ» ещё раз.')
        setSubmitting(false)
        setStage('idle')
        return
      }

      const diskPathsById = {}
      for (const entry of fileEntries) if (entry.diskPath) diskPathsById[entry.id] = entry.diskPath
      for (const r of results) if (r.ok) diskPathsById[r.id] = r.diskPath

      setStage('notifying')
      const payload = {
        orderNumber: orderNum,
        createdAt: new Date().toISOString(),
        customer: { name: name.trim(), phone, email: email.trim() },
        pvz: PVZ_LIST.find((p) => p.id === pvzId) || null,
        items,
        total,
        diskFolderPath: folder,
        files: fileEntries.map((entry) => ({ name: entry.file.name, diskPath: diskPathsById[entry.id] })),
      }

      let notified = true
      try {
        await submitOrderWebhook(payload)
      } catch {
        notified = false
      }

      navigate('/thanks', { state: { orderNumber: orderNum, total, notified } })
    } catch (err) {
      setGlobalError(err.message)
      setSubmitting(false)
      setStage('idle')
    }
  }

  return (
    <form className="order-form" onSubmit={handleSubmit} noValidate>
      <div className="order-form__main">
        <section className="order-form__section">
          <h2>1. Загрузите фото</h2>
          <UploadDropzone onFilesAdded={handleFilesAdded} onError={setUploadErrors} />
          {uploadErrors.length > 0 && (
            <ul className="field__error-list">
              {uploadErrors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          )}
          {errors.files && <div className="field__error">{errors.files}</div>}
          <FilePreviewList files={fileEntries} onRemove={removeFile} onRetry={retryFile} disabled={submitting} />
        </section>

        <section className="order-form__section">
          <h2>2. Формат и количество</h2>
          <FormatQuantityPicker quantities={quantities} setQuantity={setQuantity} disabled={submitting} />
          {errors.items && <div className="field__error">{errors.items}</div>}
        </section>

        <section className="order-form__section">
          <h2>3. Ваши данные</h2>
          <div className="field">
            <label htmlFor="name">ФИО</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={submitting}
              placeholder="Иванов Иван Иванович"
            />
            {errors.name && <div className="field__error">{errors.name}</div>}
          </div>

          <div className="field">
            <label htmlFor="phone">Телефон</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
              disabled={submitting}
              placeholder="+7 (900) 000-00-00"
            />
            {errors.phone && <div className="field__error">{errors.phone}</div>}
          </div>

          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting}
              placeholder="you@example.com"
            />
            {errors.email && <div className="field__error">{errors.email}</div>}
          </div>
        </section>

        <section className="order-form__section">
          <h2>4. Пункт выдачи</h2>
          <PvzSelect value={pvzId} onChange={setPvzId} disabled={submitting} error={errors.pvz} />
        </section>

        <section className="order-form__section">
          <label className="checkbox">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} disabled={submitting} />
            <span>
              Я согласен с <a href="/offer" target="_blank" rel="noreferrer">публичной офертой</a> и{' '}
              <a href="/privacy" target="_blank" rel="noreferrer">
                политикой конфиденциальности
              </a>
            </span>
          </label>
          {errors.agree && <div className="field__error">{errors.agree}</div>}
        </section>

        {globalError && <div className="alert alert--error">{globalError}</div>}
      </div>

      <aside className="order-form__aside">
        <OrderSummary items={items} total={total} filesCount={fileEntries.length} />
        <button type="submit" className="btn btn--primary btn--lg order-form__submit" disabled={submitting}>
          {submitting ? stageLabel(stage) : 'Оформить'}
        </button>
      </aside>
    </form>
  )
}

function stageLabel(stage) {
  switch (stage) {
    case 'folder':
      return 'Готовим папку заказа…'
    case 'uploading':
      return 'Загружаем фото…'
    case 'notifying':
      return 'Отправляем заказ…'
    default:
      return 'Оформляем…'
  }
}
