import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import { CartContext } from "../contexts/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const product = products.find((item) => item.id === id);

  if (!product) return <div className="page-container alert-text">Product not found.</div>;

  return (
    <section className="page-container product-detail-page">
      <div className="product-detail-card">
        <img src={product.imageUrl} alt={product.name} />
        <div className="product-detail-info">
          <span className="product-category">{product.category}</span>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <div className="product-price">₹{product.price.toLocaleString()}</div>
          <p className="stock-status">
            {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
          </p>
          <div className="product-detail-actions">
            <button className="btn-primary" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
            <button className="btn-ghost" onClick={() => navigate(-1)}>
              Back to shopping
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
