import React, { useState } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './styles/App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="app-container">
      <Header />
      
      <div className="content">
        {currentPage === 'home' && (
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h1>Welcome to EShop</h1>
            <p>Your modern ecommerce PWA - Shop smart, anytime, anywhere</p>
            <button 
              onClick={() => setCurrentPage('products')}
              style={{
                padding: '1rem 2rem',
                fontSize: '1.1rem',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Browse Products
            </button>
          </div>
        )}
        
        {currentPage === 'products' && <ProductList />}
        
        {currentPage === 'cart' && <Cart />}
      </div>

      <footer style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '2rem',
        flexWrap: 'wrap'
      }}>
        <button 
          onClick={() => setCurrentPage('home')}
          style={{
            background: 'none',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Home
        </button>
        <button 
          onClick={() => setCurrentPage('products')}
          style={{
            background: 'none',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Products
        </button>
        <button 
          onClick={() => setCurrentPage('cart')}
          style={{
            background: 'none',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Cart
        </button>
        <p style={{ margin: '0' }}>© 2026 EShop. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
