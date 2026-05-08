import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="product-card-img-wrap">
        {imgError ? (
          <div className="product-card-img-placeholder">🌸</div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p>{product.shortDesc}</p>
        <span className="product-card-cta">View Details →</span>
      </div>
    </div>
  );
}
