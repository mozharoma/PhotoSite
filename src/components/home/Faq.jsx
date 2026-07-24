import { useState } from 'react'
import { FAQ } from '../../data/faq.js'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="section section--muted">
      <div className="container">
        <h2 className="section__title">Частые вопросы</h2>
        <div className="faq-list">
          {FAQ.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                <button
                  className="faq-item__question"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  {item.q}
                  <span className="faq-item__chevron">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <div className="faq-item__answer">{item.a}</div>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
