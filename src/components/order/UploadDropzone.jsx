import { useRef, useState } from 'react'
import { validateFile } from '../../lib/validators.js'

export default function UploadDropzone({ onFilesAdded, onError }) {
  const inputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  function handleFiles(fileList) {
    const files = Array.from(fileList)
    const valid = []
    const errors = []

    for (const file of files) {
      const error = validateFile(file)
      if (error) errors.push(error)
      else valid.push(file)
    }

    if (errors.length) onError(errors)
    if (valid.length) onFilesAdded(valid)
  }

  return (
    <div
      className={`dropzone ${dragOver ? 'dropzone--active' : ''}`}
      onDragOver={(e) => {
        e.preventDefault()
        setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        handleFiles(e.dataTransfer.files)
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png"
        hidden
        onChange={(e) => {
          handleFiles(e.target.files)
          e.target.value = ''
        }}
      />
      <div className="dropzone__icon">📤</div>
      <p className="dropzone__title">Перетащите фото сюда или нажмите, чтобы выбрать</p>
      <p className="dropzone__hint">JPG или PNG, до 500 МБ на файл</p>
    </div>
  )
}
