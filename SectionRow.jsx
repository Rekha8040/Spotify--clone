import React from 'react';
import './SectionRow.css';

export default function SectionRow({ title, children, seeAll }) {
  return (
    <section className="section-row">
      <div className="section-row__header">
        <h2 className="section-row__title">{title}</h2>
        {seeAll && <button className="section-row__see-all">See all</button>}
      </div>
      <div className="section-row__grid">
        {children}
      </div>
    </section>
  );
}
