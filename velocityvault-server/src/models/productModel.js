const db = require('../config/db');
const AppError = require('../utils/AppError');

async function findAllProducts() {
  const sql = `
    SELECT id, title, quantity, price, description, ratings, feedback, image
    FROM products
    ORDER BY id DESC
  `;

  try {
    const [rows] = await db.query(sql);
    return rows;
  } catch (error) {
    throw new AppError('Unable to read products from database', 503, 'DATABASE_QUERY_FAILED', {
      code: error.code,
      errno: error.errno,
      sqlState: error.sqlState,
      sqlMessage: error.sqlMessage,
    });
  }
}

module.exports = {
  findAllProducts,
};
