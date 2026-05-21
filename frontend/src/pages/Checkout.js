import { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { items, total, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const placeOrder = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      clearCart();
      navigate("/");
      alert("Order confirmed! Thank you for shopping with TECH JAYAM.");
    } catch (err) {
      setError(err.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-container checkout-page">
      <div className="checkout-card">
        <h2>Checkout</h2>
        <p className="checkout-summary">{items.length} item(s) in your cart</p>
        <div className="checkout-total">
          <span>Order total</span>
          <strong>₹{total.toLocaleString()}</strong>
        </div>
        {error && <p className="alert-text">{error}</p>}
        <button className="btn-primary" onClick={placeOrder} disabled={loading || !items.length}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </section>
  );
}

export default Checkout;
