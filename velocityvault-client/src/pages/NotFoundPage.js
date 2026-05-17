import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="page-container empty-state">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="primary-link" to="/">
        Back to home
      </Link>
    </main>
  );
}

export default NotFoundPage;
