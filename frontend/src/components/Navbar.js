import { Link, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { AuthContext } from "../contexts/AuthContext";

function Navbar() {
  const { items } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get("q") || "";
  const [term, setTerm] = useState(queryParam);

  useEffect(() => {
    setTerm(queryParam);
  }, [queryParam]);

  useEffect(() => {
    if (location.pathname !== "/") return;
    const params = term.trim() ? { q: term.trim() } : {};
    setSearchParams(params);
  }, [term, location.pathname, setSearchParams]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = term.trim();
    if (location.pathname !== "/") {
      const target = trimmed ? `/?q=${encodeURIComponent(trimmed)}` : "/";
      navigate(target);
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          TECH <span>JAYAM</span>
        </Link>

        <form className="search-form" onSubmit={handleSubmit}>
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="navbar-right">
        <Link to="/cart" className="cart-link">
          <span className="cart-icon">🛒</span>
          Cart
          <span className="cart-badge">{items.length}</span>
        </Link>

        {user ? (
          <>
            <span className="user-chip">Hi, {user.name}</span>
            <button
              className="btn-ghost"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn-primary">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Navbar;
