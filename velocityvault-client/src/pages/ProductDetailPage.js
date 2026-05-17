import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ErrorPanel from '../components/ErrorPanel';
import { addToCart } from '../features/cart/cartSlice';
import { loadProducts } from '../features/products/productsSlice';
import { formatMoney, formatRating, getStock } from '../utils/formatters';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=95';

function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items: products, loading, error, hasLoaded } = useSelector((state) => state.products);
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  useEffect(() => {
    if (!hasLoaded) {
      dispatch(loadProducts());
    }
  }, [dispatch, hasLoaded]);

  const product = useMemo(
    () => products.find((item) => String(item.id) === String(productId)),
    [productId, products]
  );

  const stock = getStock(product);
  const canBuy = Boolean(product && stock > 0);

  const handleAddToCart = () => {
    if (!canBuy) {
      return;
    }

    dispatch(addToCart({ product, quantity: selectedQuantity }));
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  if (loading && !product) {
    return (
      <main className="page-container">
        <p className="status">Loading product...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-container">
        <ErrorPanel message={error} onRetry={() => dispatch(loadProducts())} loading={loading} />
      </main>
    );
  }

  if (!product) {
    return (
      <main className="page-container empty-state">
        <h1>Product not found</h1>
        <p>The product you selected is not available.</p>
        <Link className="primary-link" to="/">
          Back to products
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container product-detail">
      <div className="product-detail-media">
        <img
          src={product.image || FALLBACK_IMAGE}
          alt={product.title}
          onError={(event) => {
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </div>

      <section className="product-detail-content">
        <p className="eyebrow">Product Details</p>
        <h1>{product.title}</h1>
        <div className="detail-rating">{formatRating(product.ratings)}</div>
        <p className="detail-description">{product.description}</p>
        <p className="feedback">"{product.feedback || 'No customer feedback yet.'}"</p>
        <p className="detail-price">{formatMoney(product.price)}</p>
        <p className={stock > 0 ? 'stock-ok' : 'stock-out'}>
          {stock > 0 ? `${stock} items available` : 'Out of stock'}
        </p>

        <label className="quantity-control">
          Quantity
          <input
            type="number"
            min="1"
            max={stock}
            value={selectedQuantity}
            disabled={!canBuy}
            onChange={(event) => {
              const value = Number(event.target.value);
              setSelectedQuantity(Math.max(1, Math.min(value || 1, stock || 1)));
            }}
          />
        </label>

        <div className="action-row">
          <button type="button" onClick={handleAddToCart} disabled={!canBuy}>
            Add to cart
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={handleBuyNow}
            disabled={!canBuy}
          >
            Buy now
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductDetailPage;
