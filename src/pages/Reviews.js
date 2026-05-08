import React, { useState, useEffect, useRef } from 'react';
import { products } from '../data/products';
import FadeIn from '../components/FadeIn';
import './Reviews.css';

const STORAGE_KEY = 'tiptastic_reviews';

const initialReviews = [
  {
    id: 1,
    name: 'Aanya S.',
    product: 'Rosé Dreams',
    rating: 5,
    text: 'Absolutely obsessed with these!! They lasted me 10 days and looked so good the whole time. Will definitely be ordering again 🌸',
    image: null,
    date: '2 days ago',
  },
  {
    id: 2,
    name: 'Priya M.',
    product: 'Lavender Haze',
    rating: 5,
    text: 'The floral details are so delicate and pretty. Got so many compliments at my friend\'s wedding. Packaging was also super cute!',
    image: null,
    date: '1 week ago',
  },
  {
    id: 3,
    name: 'Riya K.',
    product: 'Cloud Nine',
    rating: 4,
    text: 'So cute and easy to apply. The 3D charms are tiny but so detailed. Minus one star only because one charm fell off after day 5.',
    image: null,
    date: '2 weeks ago',
  },
];

function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="star-rating" role="group" aria-label="Rating">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          type="button"
          className={`star-btn ${star <= (hovered || value) ? 'filled' : ''}`}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <div className="review-card-header">
        <div className="review-avatar">{review.name.charAt(0)}</div>
        <div>
          <p className="review-name">{review.name}</p>
          <p className="review-product">✦ {review.product}</p>
        </div>
        <div className="review-stars">
          {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
        </div>
      </div>
      {review.image && (
        <div className="review-img-wrap">
          <img src={review.image} alt={`${review.name}'s nails`} />
        </div>
      )}
      <p className="review-text">"{review.text}"</p>
      <p className="review-date">{review.date}</p>
    </div>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialReviews;
    } catch {
      return initialReviews;
    }
  });

  const [form, setForm] = useState({
    name: '',
    product: '',
    rating: 0,
    text: '',
    image: null,
  });
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const fileRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setForm(f => ({ ...f, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.product) e.product = 'Please select a product';
    if (!form.rating) e.rating = 'Please select a rating';
    if (!form.text.trim() || form.text.trim().length < 10) e.text = 'Review must be at least 10 characters';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const newReview = {
      id: Date.now(),
      name: form.name.trim(),
      product: form.product,
      rating: form.rating,
      text: form.text.trim(),
      image: form.image,
      date: 'Just now',
    };

    setReviews(prev => [newReview, ...prev]);
    setForm({ name: '', product: '', rating: 0, text: '', image: null });
    setPreview(null);
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '0';

  return (
    <div className="reviews-page">
      {/* Hero */}
      <div className="reviews-hero">
        <FadeIn direction="up">
          <span className="hero-eyebrow">✦ customer love</span>
          <h1 className="section-title">Real Nails, Real Girls</h1>
          <p className="section-subtitle">See what our customers are saying — and share your own look!</p>
          <div className="reviews-stats">
            <div className="stat">
              <span className="stat-num">{avgRating}</span>
              <span className="stat-label">avg rating</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">{reviews.length}</span>
              <span className="stat-label">reviews</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">{'★'.repeat(Math.round(avgRating))}</span>
              <span className="stat-label">overall</span>
            </div>
          </div>
        </FadeIn>
      </div>

      <div className="container reviews-layout">
        {/* Form */}
        <FadeIn direction="right">
          <div className="review-form-wrap">
            <h2>Share your look 💅</h2>
            <p className="form-subtitle">Bought a set? We'd love to see it!</p>

            {submitted && (
              <div className="form-success">
                🌸 Thank you! Your review has been posted.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label>Your name</label>
                <input
                  type="text"
                  placeholder="e.g. Priya M."
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Which set did you buy?</label>
                <select
                  value={form.product}
                  onChange={e => setForm(f => ({ ...f, product: e.target.value }))}
                  className={errors.product ? 'error' : ''}
                >
                  <option value="">Select a product...</option>
                  {products.map(p => (
                    <option key={p.id} value={p.name}>{p.name}</option>
                  ))}
                </select>
                {errors.product && <span className="form-error">{errors.product}</span>}
              </div>

              <div className="form-group">
                <label>Your rating</label>
                <StarRating value={form.rating} onChange={r => setForm(f => ({ ...f, rating: r }))} />
                {errors.rating && <span className="form-error">{errors.rating}</span>}
              </div>

              <div className="form-group">
                <label>Your review</label>
                <textarea
                  placeholder="Tell us what you loved about your set..."
                  value={form.text}
                  onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
                  rows={4}
                  className={errors.text ? 'error' : ''}
                />
                {errors.text && <span className="form-error">{errors.text}</span>}
              </div>

              <div className="form-group">
                <label>Add a photo (optional)</label>
                <div
                  className="photo-upload"
                  onClick={() => fileRef.current.click()}
                >
                  {preview ? (
                    <img src={preview} alt="Preview" className="photo-preview" />
                  ) : (
                    <div className="photo-placeholder">
                      <span>📸</span>
                      <p>Click to upload your nail photo</p>
                      <small>JPG, PNG up to 5MB</small>
                    </div>
                  )}
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
                {preview && (
                  <button
                    type="button"
                    className="remove-photo"
                    onClick={() => { setPreview(null); setForm(f => ({ ...f, image: null })); }}
                  >
                    Remove photo
                  </button>
                )}
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                Post My Review ✨
              </button>
            </form>
          </div>
        </FadeIn>

        {/* Reviews grid */}
        <div className="reviews-grid-wrap">
          <h2>{reviews.length} Reviews</h2>
          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <FadeIn key={r.id} direction="up" delay={`${(i % 2) * 0.1}s`}>
                <ReviewCard review={r} />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
