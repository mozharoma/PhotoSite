import { PVZ_LIST } from '../../data/pvz.js'

export default function PvzList() {
  return (
    <section id="pvz" className="section">
      <div className="container">
        <h2 className="section__title">Пункты выдачи</h2>
        <p className="section__lead">Забрать готовые фото можно в любом из партнёрских пунктов выдачи.</p>

        <div className="pvz-grid">
          {PVZ_LIST.map((pvz) => (
            <div key={pvz.id} className="pvz-card">
              <div className="pvz-card__network">{pvz.network}</div>
              <div className="pvz-card__address">{pvz.address}</div>
              <div className="pvz-card__hours">{pvz.hours}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
