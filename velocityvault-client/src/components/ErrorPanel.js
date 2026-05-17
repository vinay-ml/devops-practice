function ErrorPanel({ message, onRetry, retryLabel = 'Try again', loading = false }) {
  return (
    <section className="error-card" role="alert">
      <p className="error-title">Something went wrong</p>
      <p>{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} disabled={loading}>
          {loading ? 'Retrying...' : retryLabel}
        </button>
      )}
    </section>
  );
}

export default ErrorPanel;
