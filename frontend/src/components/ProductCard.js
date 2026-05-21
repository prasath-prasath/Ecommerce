import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.imageUrl} alt={product.name} />
        </Link>
        <span className="product-tag">{product.category}</span>
      </div>
      <div className="product-content">
        <Link to={`/product/${product.id}`} className="product-title">
          {product.name}
        </Link>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <strong>₹{product.price.toLocaleString()}</strong>
          <span>{product.stock} left</span>
        </div>
      </div>
      <div className="product-actions">
        <button className="btn-primary" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
        <Link className="btn-ghost" to={`/product/${product.id}`}>
          View
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
