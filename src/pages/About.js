import React from 'react';
import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero">
        <span className="hero-eyebrow">✦ our story</span>
        <h1 className="section-title">Behind the Brand</h1>
      </div>

      <div className="container">
        {/* Story section */}
        <div className="about-grid">
          <FadeIn direction="right">
            <div className="about-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80"
                alt="Tiptastic brand"
              />
              <div className="about-img-badge">Est. 2022 🌸</div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay="0.1s">
            <div className="about-text">
              <h2>Hi, I'm the girl behind Tiptastic ✨</h2>
              <p>
                Tiptastic started as a passion project born out of a love for beautiful nails and the belief that everyone deserves to feel put-together — without spending hours at a salon.
              </p>
              <p>
                Every single set is designed and handcrafted by me, with so much care and attention to detail. I obsess over the colours, the shapes, the finishes — because I know how much a fresh set of nails can change your whole mood.
              </p>
              <p>
                What started as a small Instagram page has grown into a community of nail lovers who share the same love for cute, aesthetic, and affordable press-ons. I'm so grateful for every single one of you.
              </p>
              <p>
                Whether you're a press-on newbie or a total nail girlie, there's a Tiptastic set made just for you. 💕
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Values */}
        <div className="about-values">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '12px' }}>What we stand for</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>The values that go into every set we make</p>
          <div className="values-grid">
            {[
              { icon: '💅', title: 'Quality First', desc: 'We use only premium materials so your nails look and feel salon-perfect.' },
              { icon: '🎨', title: 'Original Designs', desc: "Every design is original — you won't find our sets anywhere else." },
              { icon: '💕', title: 'Made with Love', desc: 'Each set is handcrafted with care, packed with love, and sent with good vibes.' },
              { icon: '🌍', title: 'Inclusive Sizing', desc: 'We offer a wide range of sizes because beautiful nails are for everyone.' },
            ].map((v, i) => (
              <FadeIn key={v.title} direction="up" delay={`${i * 0.1}s`}>
                <div className="value-card">
                  <span>{v.icon}</span>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* CTA */}
        <FadeIn direction="up">
          <div className="about-cta">
            <h2>Ready to find your perfect set?</h2>
            <p>Browse the full collection and DM us on Instagram to order.</p>
            <div className="about-cta-btns">
              <Link to="/gallery" className="btn btn-primary">Shop the Collection</Link>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="btn btn-outline">
                Follow on Instagram
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
