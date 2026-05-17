import { Link } from 'react-router-dom';
import { formatMoney, formatRating, getStock } from '../utils/formatters';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=95';

function ProductCard({ product, index }) {
  const title = product?.title || 'Untitled product';
  const image = product?.image || FALLBACK_IMAGE;
  const description = product?.description || 'No description available.';
  const feedback = product?.feedback || 'No customer feedback yet.';
  const stock = getStock(product);
  const productPath = `/products/${product?.id || index}`;

  return (
    <Link className="product-card-link" to={productPath}>
      <article className="product-card">
        <div className="product-image-link">
          <img
            src={image}
            alt={title}
            onError={(event) => {
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
        </div>
        <div className="product-content">
          <div className="product-heading">
            <h2>{title}</h2>
            <span>{formatRating(product?.ratings)}</span>
          </div>
          <p className="description">{description}</p>
          <p className="feedback">"{feedback}"</p>
          <div className="product-meta">
            <strong>{formatMoney(product?.price)}</strong>
            <span>{stock} in stock</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default ProductCard;
