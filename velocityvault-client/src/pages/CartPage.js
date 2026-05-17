import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PriceSummary from '../components/PriceSummary';
import { removeFromCart, updateQuantity } from '../features/cart/cartSlice';
import { formatMoney } from '../utils/formatters';

function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  if (cart.items.length === 0) {
    return (
      <main className="page-container empty-state">
        <h1>Your cart is empty</h1>
        <p>Add products to your cart before checkout.</p>
        <Link className="primary-link" to="/">
          Continue shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container split-layout">
      <section>
        <h1>Shopping Cart</h1>
        <div className="cart-list">
          {cart.items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <h2>{item.title}</h2>
                <p>{formatMoney(item.price)}</p>
                <label>
                  Quantity
                  <input
                    type="number"
                    min="1"
                    max={item.quantity}
                    value={item.cartQuantity}
                    onChange={(event) => {
                      dispatch(
                        updateQuantity({
                          productId: item.id,
                          quantity: Number(event.target.value),
                        })
                      );
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="remove-button"
                  onClick={() => dispatch(removeFromCart(item.id))}
                  aria-label={`Remove ${item.title} from cart`}
                >
                  Remove
                </button>
              </div>
              <strong>{formatMoney(item.price * item.cartQuantity)}</strong>
            </article>
          ))}
        </div>
      </section>

      <section>
        <PriceSummary
          itemCount={cart.totalQuantity}
          subtotal={cart.subtotal}
          tax={cart.tax}
          shipping={cart.shipping}
          total={cart.total}
        />
        <Link className="checkout-button" to="/checkout">
          Proceed to checkout
        </Link>
      </section>
    </main>
  );
}

export default CartPage;
