import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getMembershipPlans } from '../../data/membershipPlans';

const withTag = (plans, key, tag) => {
  const plan = plans.find((item) => item.key === key);
  return plan ? { ...plan, tag } : null;
};

const MembershipSection = ({ t, language }) => {
  const plans = getMembershipPlans(language);
  const featuredMemberships = [
    withTag(plans, '1-day', t.home.membershipTags[0]),
    withTag(plans, '1-month', t.home.membershipTags[1]),
    withTag(plans, '3-months', t.home.membershipTags[2]),
    withTag(plans, '12-months', t.home.membershipTags[3]),
  ].filter(Boolean);

  return (
    <section className="membership-section section">
      <div className="container">
        <div className="section-header-row" data-reveal>
          <span className="section-kicker">MEMBERSHIP</span>
          <h2 className="section-title">{t.home.membershipTitle}</h2>
          <p className="section-subtitle">{t.home.membershipSubtitle}</p>
        </div>

        <div className="membership-board">
          {featuredMemberships.map((plan) => (
            <Link
              to="/contact"
              className={`membership-card ${plan.featured ? 'featured' : ''}`}
              key={`${plan.category}-${plan.duration}`}
              data-reveal
            >
              <span className="membership-kicker">{plan.category}</span>
              <span className="membership-badge">{plan.tag}</span>
              <h3>{plan.duration}</h3>
              <div className="membership-price">
                <span>{plan.price}</span>
                <small>{plan.currency}</small>
              </div>
              <p>{plan.note}</p>
              <span className="membership-action">{t.home.talk} <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>

        <div className="membership-cta" data-reveal>
          <p>{t.home.membershipNeed}</p>
          <Link to="/services" className="vio-btn vio-btn-secondary">
            {t.home.membershipAll} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;
