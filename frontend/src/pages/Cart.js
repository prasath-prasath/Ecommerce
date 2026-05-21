import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import CartItem from "../components/CartItem";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const { items, removeFromCart, updateQty, total } = useContext(CartContext);
  const navigate = useNavigate();

  if (!items.length) return (
    <section className="page-container">
      <div className="empty-state-card">
        <h2>Your cart is empty</h2>
        <p>Add items from the home page to start shopping.</p>
        <Link className="btn-primary" to="/">Go shopping</Link>
      </div>
    </section>
  );

  return (
    <section className="page-container cart-page">
      <div className="cart-list">
        <h2>Shopping Cart</h2>
        {items.map((item) => (
          <CartItem key={item.id} item={item} onRemove={removeFromCart} onUpdate={updateQty} />
        ))}
      </div>

      <aside className="cart-summary">
        <div className="summary-card">
          <h3>Order summary</h3>
          <p>{items.length} item(s)</p>
          <div className="summary-total">
            <span>Total</span>
            <strong>₹{total.toLocaleString()}</strong>
          </div>
          <button className="btn-primary" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </section>
  );
}

export default Cart;
