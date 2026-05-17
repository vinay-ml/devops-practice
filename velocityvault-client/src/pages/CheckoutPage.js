import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PriceSummary from '../components/PriceSummary';
import { clearCart } from '../features/cart/cartSlice';
import { placeOrder } from '../features/checkout/checkoutSlice';

const initialForm = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
};

function validateForm(form) {
  if (!form.fullName || !form.email || !form.address || !form.city || !form.postalCode) {
    return 'Please fill all shipping details.';
  }

  if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    return 'Please enter a valid email address.';
  }

  if (!/^\d{12,19}$/.test(form.cardNumber.replace(/\s/g, ''))) {
    return 'Enter a valid demo card number with 12 to 19 digits.';
  }

  if (!/^\d{2}\/\d{2}$/.test(form.expiry)) {
    return 'Enter expiry in MM/YY format.';
  }

  if (!/^\d{3,4}$/.test(form.cvv)) {
    return 'Enter a valid CVV.';
  }

  return '';
}

function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationError = validateForm(form);

    if (validationError) {
      setError(validationError);
      return;
    }

    dispatch(
      placeOrder({
        customer: {
          fullName: form.fullName,
          email: form.email,
          address: form.address,
          city: form.city,
          postalCode: form.postalCode,
        },
        items: cart.items,
        totals: {
          subtotal: cart.subtotal,
          tax: cart.tax,
          shipping: cart.shipping,
          total: cart.total,
        },
        payment: {
          method: 'Demo card',
          last4: form.cardNumber.replace(/\s/g, '').slice(-4),
        },
      })
    );
    dispatch(clearCart());
    navigate('/order-success');
  };

  if (cart.items.length === 0) {
    return (
      <main className="page-container empty-state">
        <h1>No items to checkout</h1>
        <p>Your cart is empty. Add products before checkout.</p>
        <Link className="primary-link" to="/">
          Continue shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container split-layout">
      <section>
        <h1>Checkout</h1>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Shipping Details</h2>
          <input
            name="fullName"
            placeholder="Full name"
            value={form.fullName}
            onChange={handleChange}
          />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />
          <div className="form-row">
            <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
            <input
              name="postalCode"
              placeholder="Postal code"
              value={form.postalCode}
              onChange={handleChange}
            />
          </div>

          <h2>Demo Payment</h2>
          <input
            name="cardNumber"
            placeholder="Card number"
            value={form.cardNumber}
            onChange={handleChange}
          />
          <div className="form-row">
            <input name="expiry" placeholder="MM/YY" value={form.expiry} onChange={handleChange} />
            <input name="cvv" placeholder="CVV" value={form.cvv} onChange={handleChange} />
          </div>

          <button type="submit">Place demo order</button>
        </form>
      </section>

      <PriceSummary
        itemCount={cart.totalQuantity}
        subtotal={cart.subtotal}
        tax={cart.tax}
        shipping={cart.shipping}
        total={cart.total}
      />
    </main>
  );
}

export default CheckoutPage;
