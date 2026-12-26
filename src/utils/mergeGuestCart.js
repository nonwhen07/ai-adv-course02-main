const db = require('../database');

// Claim only guest rows from this browser, after credentials have been verified.
// Preserve quantities; the existing checkout stock check handles stock changes.
const mergeGuestCart = db.transaction((sessionId, userId) => {
  if (!sessionId) return;
  const guests = db.prepare('SELECT * FROM cart_items WHERE session_id = ? AND user_id IS NULL').all(sessionId);
  for (const item of guests) {
    const existing = db.prepare('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?').get(userId, item.product_id);
    if (existing) {
      db.prepare('UPDATE cart_items SET quantity = quantity + ? WHERE id = ?').run(item.quantity, existing.id);
      db.prepare('DELETE FROM cart_items WHERE id = ?').run(item.id);
    } else {
      db.prepare('UPDATE cart_items SET user_id = ?, session_id = NULL WHERE id = ?').run(userId, item.id);
    }
  }
});
module.exports = mergeGuestCart;
