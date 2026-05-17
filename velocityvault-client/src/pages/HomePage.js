import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ErrorPanel from '../components/ErrorPanel';
import ProductCard from '../components/ProductCard';
import { loadProducts } from '../features/products/productsSlice';

function HomePage() {
  const dispatch = useDispatch();
  const { items: products, loading, error, hasLoaded } = useSelector((state) => state.products);
  const displayedProducts = useMemo(() => [...products].reverse(), [products]);

  useEffect(() => {
    if (!hasLoaded) {
      dispatch(loadProducts());
    }
  }, [dispatch, hasLoaded]);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Velocity Vault Supercars</p>
          <h1>Build Your Dream Garage</h1>
        </div>

        <div className="hero-globe" aria-hidden="true">
          <div className="globe-core">
            <span className="globe-ring globe-ring-one" />
            <span className="globe-ring globe-ring-two" />
            <span className="globe-ring globe-ring-three" />
            <span className="globe-orbit" />
          </div>
        </div>
      </section>

      <main className="products-section">
        {loading && products.length === 0 && <p className="status">Loading products...</p>}

        {error && (
          <ErrorPanel message={error} onRetry={() => dispatch(loadProducts())} loading={loading} />
        )}

        {hasLoaded && !loading && !error && products.length === 0 && (
          <p className="status">No products found.</p>
        )}

        <div className="product-grid">
          {displayedProducts.map((product, index) => (
            <ProductCard
              product={product}
              index={index}
              key={product?.id || `${product?.title}-${index}`}
            />
          ))}
        </div>
      </main>
    </>
  );
}

export default HomePage;
