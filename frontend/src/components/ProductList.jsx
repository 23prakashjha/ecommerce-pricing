import React, { useState } from 'react';
import './ProductList.css';

function generateProducts() {
  return Array(20)
    .fill(0)
    .map((_, i) => ({
      id: i + 1,
      name: `Cool T-Shirt #${i + 1}`,
      base: 50 + i * 15,
      multiplier: 1 + (i % 15) * 0.1,
      discount: (i % 15) * 15,
      image: '/images/default-shirt.jpg', // ✅ Same image for all
    }));
}

function ProductCard({ product, onAddToCart }) {
  const { name, base, multiplier, discount, image } = product;
  const originalPrice = base * multiplier;
  const discountedPrice = Math.max(originalPrice - discount, 0);
  const [showDiscounted, setShowDiscounted] = useState(true);

  return (
    <div className="product-card">
      <img
        src={image}
        alt={name}
        className="product-img"
      />
      <h3 className="product-title">{name}</h3>
      <p className="product-desc">High-quality cotton, super comfy.</p>

      <div className="discount-info">
        <label>
          Discount: <strong>${discount.toFixed(2)}</strong>
        </label>
      </div>

      <div className="price-toggle">
        <label>
          <input
            type="checkbox"
            checked={showDiscounted}
            onChange={() => setShowDiscounted(!showDiscounted)}
          />
          Show Discounted Price
        </label>
      </div>

      <div className="price-section">
        {showDiscounted && discountedPrice < originalPrice ? (
          <>
            <p className="price discounted">${discountedPrice.toFixed(2)}</p>
            <p className="old-price">${originalPrice.toFixed(2)}</p>
          </>
        ) : (
          <p className="price">${originalPrice.toFixed(2)}</p>
        )}
      </div>

      <button
        className="add-btn"
        onClick={() =>
          onAddToCart({
            id: product.id,
            name,
            price: discountedPrice,
          })
        }
      >
        🛒 Add to Cart
      </button>
    </div>
  );
}

export default function ProductList() {
  const products = generateProducts();
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">🛍️ My Store</div>
        <div className="cart-section" onClick={() => setCartOpen(!cartOpen)}>
          🛒 Cart ({cart.length})
          {cartOpen && (
            <div className="cart-dropdown">
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
              ) : (
                <>
                  <ul>
                    {cart.map((item, idx) => (
                      <li key={idx}>
                        {item.name} - ${item.price.toFixed(2)}
                      </li>
                    ))}
                  </ul>
                  <p className="cart-total">
                    Total: <strong>${totalPrice.toFixed(2)}</strong>
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      <main className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </main>
    </>
  );
}
