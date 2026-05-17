import { formatMoney } from '../utils/formatters';

function PriceSummary({ subtotal, tax, shipping, total, itemCount = 0 }) {
  return (
    <aside className="price-summary">
      <div className="summary-header">
        <div>
          <p className="eyebrow">Checkout</p>
          <h2>Order Summary</h2>
        </div>
        <span className="summary-badge">
          {itemCount} item{itemCount === 1 ? '' : 's'}
        </span>
      </div>

      <div className="summary-lines">
        <div className="summary-line">
          <span>Subtotal</span>
          <strong>{formatMoney(subtotal)}</strong>
        </div>
        <div className="summary-line">
          <span>Estimated tax</span>
          <strong>{formatMoney(tax)}</strong>
        </div>
        <div className="summary-line">
          <span>Shipping</span>
          <strong className={shipping === 0 ? 'free-shipping' : ''}>
            {shipping === 0 ? 'Free' : formatMoney(shipping)}
          </strong>
        </div>
      </div>

      <div className="summary-savings">Free shipping on orders above $100</div>

      <div className="summary-line summary-total">
        <span>Total</span>
        <strong>{formatMoney(total)}</strong>
      </div>
    </aside>
  );
}

export default PriceSummary;
