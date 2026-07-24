import OrderForm from '../components/order/OrderForm.jsx'

export default function OrderPage() {
  return (
    <section className="section order-page">
      <div className="container">
        <h1 className="section__title">Оформление заказа</h1>
        <p className="section__lead">Загрузите фото, выберите формат и пункт выдачи — мы напечатаем и доставим заказ.</p>
        <OrderForm />
      </div>
    </section>
  )
}
