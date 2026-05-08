import React, { useState, useEffect } from 'react';
import { products as allProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import FadeIn from '../components/FadeIn';
import './Gallery.css';

export default function Gallery() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate async data fetch
    const timer = setTimeout(() => {
      setProducts(allProducts);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="gallery-page">
      <div className="gallery-hero">
        <span className="hero-eyebrow">✦ all designs</span>
        <h1 className="section-title">The Collection</h1>
        <p className="section-subtitle">Every set is handcrafted with love. Find your perfect match.</p>
      </div>

      <div className="container">
        {loading ? (
          <div className="gallery-grid">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="gallery-empty">
            <span>🌸</span>
            <p>New collections coming soon — follow us on Instagram for sneak peeks!</p>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="btn btn-primary">
              Follow @tiptastic
            </a>
          </div>
        ) : (
          <div className="gallery-grid">
            {products.map((p, i) => (
              <FadeIn key={p.id} direction="up" delay={`${(i % 3) * 0.1}s`}>
                <ProductCard product={p} />
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
