import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Velocity Vault
      </Link>
      <nav className="site-nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/cart">Cart ({totalQuantity})</NavLink>
      </nav>
    </header>
  );
}

export default Header;
