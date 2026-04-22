import React, { useState, useEffect } from 'react';
import { useProductStore, useCartStore } from '../store/store';
import ProductCard from './ProductCard';
import '../styles/ProductList.css';

const ProductList = () => {
  const { products, filterByCategory } = useProductStore();
  const { addToCart } = useCartStore();
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    filterByCategory(selectedCategory);
  }, [selectedCategory, filterByCategory]);

  const categories = ['all', 'electronics', 'accessories'];

  return (
    <div className="product-list-container">
      <h1>Our Products</h1>
      
      <div className="category-filter">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
