import React from 'react';
import './ProductCard.css';

function ProductCard({ product }) {
  const { name, price } = product;

  const handleBuyNow = () => {
    alert(`Thank you for purchasing the ${name}!`);
  };

  return (
    <div className="product-card">
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">₹{price.toLocaleString()}</p>
      </div>
      <button type="button" className="buy-btn" onClick={handleBuyNow}>
        Buy Now
      </button>
    </div>
  );
}

export default ProductCard;
