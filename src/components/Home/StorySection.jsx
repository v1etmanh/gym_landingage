import React from 'react';

const statValues = ['15+', '1K+', '12+'];

const StorySection = ({ t }) => {
  const stats = statValues.map((value, index) => ({
    value,
    label: t.home.stats[index],
  }));

  return (
    <section className="story-section section">
      <div className="container story-grid">
        <div className="section-kicker" data-reveal>BRAND STORY</div>
        <div className="story-copy" data-reveal>
          <h2>{t.home.storyTitle}</h2>
          <p>{t.home.storyText}</p>
          <div className="inline-stats" aria-label="VIO FITNESS highlights">
            {stats.map((stat) => (
              <span key={stat.label}>
                <strong>{stat.value}</strong> {stat.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
