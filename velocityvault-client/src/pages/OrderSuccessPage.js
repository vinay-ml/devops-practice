import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PriceSummary from '../components/PriceSummary';
import { formatMoney } from '../utils/formatters';

function OrderSuccessPage() {
  const order = useSelector((state) => state.checkout.latestOrder);

  if (!order) {
    return (
      <main className="page-container empty-state">
        <h1>No recent order</h1>
        <p>Complete checkout to see your order confirmation.</p>
        <Link className="primary-link" to="/">
          Continue shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container split-layout">
      <section className="success-card">
        <p className="eyebrow">Order confirmed</p>
        <h1>Thank you, {order.customer.fullName}</h1>
        <p>Your demo order has been placed successfully.</p>
        <p>
          <strong>Order ID:</strong> {order.id}
        </p>
        <p>
          <strong>Email:</strong> {order.customer.email}
        </p>
        <p>
          <strong>Payment:</strong> {order.payment.method} ending in {order.payment.last4}
        </p>
        <Link className="primary-link" to="/">
          Continue shopping
        </Link>
      </section>

      <section className="receipt-panel">
        <h2>Purchased Items</h2>
        <div className="order-items">
          {order.items.map((item) => (
            <div className="order-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <span>{item.title}</span>
                <small>
                  Qty {item.cartQuantity} x {formatMoney(item.price)}
                </small>
              </div>
              <strong>{formatMoney(item.price * item.cartQuantity)}</strong>
            </div>
          ))}
        </div>
        <PriceSummary
          itemCount={order.items.reduce((total, item) => total + item.cartQuantity, 0)}
          subtotal={order.totals.subtotal}
          tax={order.totals.tax}
          shipping={order.totals.shipping}
          total={order.totals.total}
        />
      </section>
    </main>
  );
}

export default OrderSuccessPage;
