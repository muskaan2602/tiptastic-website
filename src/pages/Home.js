import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products as allProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import FadeIn from '../components/FadeIn';
import './Home.css';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFeatured(allProducts.slice(0, 3));
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <FadeIn direction="right" delay="0s" className="hero-content-wrap">
          <div className="hero-content">
            <span className="hero-eyebrow">✦ handcrafted press-on nails</span>
            <h1>Your nails,<br /><em>your vibe.</em></h1>
            <p>Salon-quality press-on nails designed to make you feel gorgeous — no appointment needed.</p>
            <div className="hero-btns">
              <Link to="/gallery" className="btn btn-primary">Shop the Collection</Link>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="btn btn-outline">
                Follow on Instagram
              </a>
            </div>
          </div>
        </FadeIn>
        <FadeIn direction="left" delay="0.15s" className="hero-visual-wrap">
          <div className="hero-visual">
            <div className="hero-blob" />
            <div className="hero-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700&q=80"
                alt="Beautiful press-on nails"
              />
            </div>
            <div className="hero-badge">✨ New drops weekly</div>
          </div>
        </FadeIn>
      </section>

      {/* Features strip */}
      <section className="features-strip">
        <div className="container">
          <div className="features-grid">
            {[
              { icon: '💅', text: 'Salon-quality finish' },
              { icon: '🌸', text: 'Handcrafted designs' },
              { icon: '📦', text: 'Ships nationwide' },
              { icon: '✨', text: 'Lasts up to 2 weeks' },
            ].map((f, i) => (
              <FadeIn key={f.text} direction="up" delay={`${i * 0.1}s`}>
                <div className="feature-item">
                  <span>{f.icon}</span>
                  <p>{f.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <FadeIn direction="up">
            <div className="section-header">
              <h2 className="section-title">Fan Favourites</h2>
              <p className="section-subtitle">Our most-loved sets, straight from the 'gram</p>
            </div>
          </FadeIn>
          <div className="featured-grid">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
              : featured.map((p, i) => (
                  <FadeIn key={p.id} direction="up" delay={`${i * 0.12}s`}>
                    <ProductCard product={p} />
                  </FadeIn>
                ))
            }
          </div>
          <FadeIn direction="up" delay="0.1s">
            <div className="featured-cta">
              <Link to="/gallery" className="btn btn-primary">View All Designs</Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="instagram-section">
        <div className="container">
          <FadeIn direction="up">
            <div className="section-header">
              <h2 className="section-title">As seen on Instagram</h2>
              <p className="section-subtitle">Follow along for new drops, inspo, and behind-the-scenes</p>
            </div>
          </FadeIn>
          <FadeIn direction="up" delay="0.1s">
            <div className="ig-grid">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <a
                key={i}
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="ig-tile"
              >
                <img
                  src={`https://images.unsplash.com/photo-160465489461${i}-df63bc536371?w=400&q=70`}
                  alt={`Instagram post ${i}`}
                  loading="lazy"
                  onError={e => {
                    e.target.style.display = 'none';
                    e.target.parentNode.classList.add('ig-tile-fallback');
                  }}
                />
                <div className="ig-overlay">
                  <span>View on Instagram ↗</span>
                </div>
              </a>
            ))}
            </div>
          </FadeIn>
          <FadeIn direction="up" delay="0.15s">
            <div className="featured-cta">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="btn btn-primary">
                Follow @tiptastic ✨
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
