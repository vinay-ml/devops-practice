const API_GATEWAY_URL = process.env.REACT_APP_API_GATEWAY_URL || 'http://localhost:4000';

function getErrorMessage(status, body) {
  if (body?.error?.message) {
    return body.error.message;
  }

  if (status === 404) {
    return 'Product service route was not found.';
  }

  if (status >= 500) {
    return 'Product service is temporarily unavailable. Please try again.';
  }

  return 'Unable to load products. Please try again.';
}

export async function fetchProducts() {
  let response;

  try {
    response = await fetch(`${API_GATEWAY_URL}/api/products`);
  } catch (error) {
    throw new Error('Unable to connect to the API gateway. Please make sure it is running.');
  }

  let body;

  try {
    body = await response.json();
  } catch (error) {
    throw new Error('API gateway returned an invalid response');
  }

  if (!response.ok) {
    throw new Error(getErrorMessage(response.status, body));
  }

  const products = Array.isArray(body) ? body : body.data;

  if (!Array.isArray(products)) {
    throw new Error('Product data is not in the expected format.');
  }

  return products;
}
