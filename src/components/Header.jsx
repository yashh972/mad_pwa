import React from 'react';
import { useCartStore, useUserStore } from '../store/store';
import '../styles/Header.css';

const Header = () => {
  const { cart } = useCartStore();
  const { user, logout } = useUserStore();
  const cartCount = cart.length;

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🛒 EShop</h1>
        </div>
        
        <nav className="nav">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#cart">Cart ({cartCount})</a></li>
          </ul>
        </nav>

        <div className="user-section">
          {user ? (
            <div className="user-menu">
              <span>Welcome, {user.name}!</span>
              <button onClick={logout} className="logout-btn">Logout</button>
            </div>
          ) : (
            <span className="login-prompt">Not logged in</span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
