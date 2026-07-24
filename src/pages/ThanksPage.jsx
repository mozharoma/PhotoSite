import { Link, Navigate, useLocation } from 'react-router-dom'
import { formatPrice } from '../data/pricing.js'

export default function ThanksPage() {
  const { state } = useLocation()

  if (!state?.orderNumber) {
    return <Navigate to="/" replace />
  }

  const { orderNumber, total, notified } = state

  return (
    <section className="section thanks-page">
      <div className="container thanks-page__inner">
        <div className="thanks-page__icon">✅</div>
        <h1>Спасибо за заказ!</h1>
        <p className="thanks-page__order">
          Номер заказа: <strong>№{orderNumber}</strong>
        </p>
        {typeof total === 'number' && (
          <p>
            Сумма заказа: <strong>{formatPrice(total)}</strong>
          </p>
        )}

        {notified === false && (
          <div className="alert alert--warning">
            Ваши фото уже загружены и сохранены, но автоматическое уведомление менеджеру отправить не удалось.
            Пожалуйста, сообщите номер заказа по телефону или e-mail из раздела «Контакты».
          </div>
        )}

        <div className="thanks-page__details">
          <h2>Что дальше?</h2>
          <ul>
            <li>Печать занимает 1–2 рабочих дня.</li>
            <li>Доставка в выбранный пункт выдачи — ещё 1–2 дня.</li>
            <li>Мы пришлём письмо на указанный e-mail, когда заказ будет готов к выдаче.</li>
          </ul>
        </div>

        <div className="thanks-page__contacts">
          <h2>Остались вопросы?</h2>
          {/* ⚠️ Замените на реальные контакты компании */}
          <p>Телефон: +7 (900) 000-00-00</p>
          <p>E-mail: order@photoprint.example</p>
        </div>

        <Link to="/" className="btn btn--primary">
          На главную
        </Link>
      </div>
    </section>
  )
}
