// Header.tsx (solo le parti rilevanti)
import React from "react";
import { useCart } from "../../components/CartContext";
import "./Header.css";

const Header: React.FC = () => {
  const { totalCount, openCart } = useCart();

  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__title">React Meal</h1>

        <button type="button" className="header__cartBtn" onClick={openCart}>
          <span className="header__cartIcon" aria-hidden>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M7 7V6a5 5 0 0 1 10 0v1h2a1 1 0 0 1 .99 1.141l-1.6 11A2 2 0 0 1 16.4 21H7.6a2 2 0 0 1-1.99-1.859l-1.6-11A1 1 0 0 1 5 7h2zm2 0h6V6a3 3 0 0 0-6 0v1z" />
            </svg>
          </span>
          <span className="header__cartText">Your Cart</span>
          <span className="header__badge">{totalCount}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
