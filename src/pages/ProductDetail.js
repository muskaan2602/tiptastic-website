import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedShape, setSelectedShape] = useState('');
  const [imgError, setImgError] = useState(false);

  if (!product) {
    return (
      <div className="detail-not-found">
        <span>🌸</span>
        <p>Product not found.</p>
        <button className="btn btn-primary" onClick={() => navigate('/gallery')}>Back to Gallery</button>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="container">
        <button className="detail-back" onClick={() => navigate(-1)}>
          ← Back to Gallery
        </button>

        <div className="detail-grid">
          {/* Image */}
          <div className="detail-img-wrap">
            {imgError ? (
              <div className="detail-img-placeholder">🌸</div>
            ) : (
              <img
                src={product.image}
                alt={product.name}
                onError={() => setImgError(true)}
              />
            )}
            {product.tag && <span className="product-tag">{product.tag}</span>}
          </div>

          {/* Info */}
          <div className="detail-info">
            <h1>{product.name}</h1>
            <p className="detail-desc">{product.fullDesc}</p>

            {/* Size selector */}
            <div className="detail-options">
              <label>Size</label>
              <div className="option-chips">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    className={`chip ${selectedSize === s ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Shape selector */}
            <div className="detail-options">
              <label>Shape</label>
              <div className="option-chips">
                {product.shapes.map(sh => (
                  <button
                    key={sh}
                    className={`chip ${selectedShape === sh ? 'selected' : ''}`}
                    onClick={() => setSelectedShape(sh)}
                  >
                    {sh}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={product.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary detail-shop-btn"
            >
              Shop on Instagram ↗
            </a>

            <p className="detail-note">
              💌 DM us on Instagram to place your order. We ship nationwide!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
