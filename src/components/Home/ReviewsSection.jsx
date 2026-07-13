import React from 'react';
import { ArrowRight } from 'lucide-react';

const googleReviews = [
  {
    name: 'Tran Huynh Dai Nghia',
    quote: 'Clean, modern, well-equipped. Great atmosphere and a healthy drink bar after workouts.',
  },
  {
    name: 'Veronique Vysotkaya',
    quote: 'Clean, stylish, well-designed. New equipment, welcoming staff, and a sauna after workouts.',
  },
  {
    name: 'Maria Stadler',
    quote: 'Everything is new and clean. Friendly staff, cool AC, and protein shakes at the cafe.',
  },
];

const ReviewsSection = ({ t }) => {
  return (
    <section className="reviews-section section">
      <div className="container">
        <div className="section-header-row" data-reveal>
          <span className="section-kicker">GOOGLE MAPS REVIEWS</span>
          <h2 className="section-title">{t.home.reviewsTitle}</h2>
          <p className="section-subtitle">{t.home.reviewsSubtitle}</p>
        </div>
        <div className="reviews-grid">
          {googleReviews.map((review) => (
            <article className="review-card" key={review.name} data-reveal>
              <div className="review-rating" aria-label="Five star review">★★★★★</div>
              <blockquote>“{review.quote}”</blockquote>
              <footer>{review.name}</footer>
            </article>
          ))}
        </div>
        <a
          className="map-review-link"
          href="https://maps.app.goo.gl/bMJE82942XTw4XA26"
          target="_blank"
          rel="noreferrer"
        >
          {t.home.reviewLink} <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
};

export default ReviewsSection;
