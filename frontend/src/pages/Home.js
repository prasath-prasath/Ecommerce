import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q")?.toLowerCase() || "";

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (!query) return true;
      return [product.name, product.category, product.description]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [query]);

  return (
    <section className="page-container">
      <div className="hero-banner">
        <div className="hero-copy">
          <p className="eyebrow">Shop the best deals today</p>
          <h1>Welcome to TECH JAYAM - Smart Shopping Experience.</h1>
          <p>
            Browse top categories, discover trending collections, and enjoy a seamless checkout experience.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => window.scrollTo({ top: 700, behavior: 'smooth' })}>
              Shop Now
            </button>
          </div>
          <div className="hero-stats">
            <div>
              <strong>150+</strong>
              <span>Brands</span>
            </div>
            <div>
              <strong>1200+</strong>
              <span>Products</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Support</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"
            alt="Shopping overview"
          />
        </div>
      </div>

      <div className="section-heading">
        <h2>Explore products</h2>
        <span>{filteredProducts.length} products found</span>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Home;
