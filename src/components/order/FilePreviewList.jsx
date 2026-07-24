function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} КБ`
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`
}

const STATUS_LABELS = {
  pending: 'В очереди',
  uploading: 'Загрузка…',
  done: 'Загружено',
  error: 'Ошибка',
}

export default function FilePreviewList({ files, onRemove, onRetry, disabled }) {
  if (!files.length) return null

  return (
    <ul className="file-list">
      {files.map((entry) => (
        <li key={entry.id} className={`file-item file-item--${entry.status}`}>
          <img src={entry.previewUrl} alt="" className="file-item__thumb" />
          <div className="file-item__info">
            <div className="file-item__name">{entry.file.name}</div>
            <div className="file-item__meta">
              {formatSize(entry.file.size)} · {STATUS_LABELS[entry.status]}
            </div>
            <div className="file-item__progress">
              <div className="file-item__progress-bar" style={{ width: `${entry.progress}%` }} />
            </div>
            {entry.status === 'error' && <div className="file-item__error">{entry.error}</div>}
          </div>
          <div className="file-item__actions">
            {entry.status === 'error' && (
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => onRetry(entry.id)}>
                Повторить
              </button>
            )}
            {!disabled && entry.status !== 'uploading' && (
              <button type="button" className="file-item__remove" aria-label="Удалить файл" onClick={() => onRemove(entry.id)}>
                ✕
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
