import React from 'react';
import ProductCard from './components/ProductCard';
import './App.css';

const PRODUCTS = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Tablet", price: 15000 },
  { id: 4, name: "Smartwatch", price: 8000 }
];

function App() {
  return (
    <div className="products-container">
      <header className="products-header">
        <h1>Product Catalog</h1>
        <p>Browse our list of premium products</p>
      </header>

      <main className="products-grid">
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </div>
  );
}

export default App;
