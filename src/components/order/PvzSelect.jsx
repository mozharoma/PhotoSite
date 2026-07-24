import { PVZ_LIST } from '../../data/pvz.js'

export default function PvzSelect({ value, onChange, disabled, error }) {
  return (
    <div className="field">
      <label htmlFor="pvz">Пункт выдачи</label>
      <select id="pvz" value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled}>
        <option value="">Выберите пункт выдачи</option>
        {PVZ_LIST.map((pvz) => (
          <option key={pvz.id} value={pvz.id}>
            {pvz.network} — {pvz.address}
          </option>
        ))}
      </select>
      {error && <div className="field__error">{error}</div>}
    </div>
  )
}
