import React from 'react';

function Achievements() {
  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '200+', label: 'Projects Delivered' },
    { number: '50+', label: 'Clients Worldwide' },
  ];

  return (
    <section className="achievements-section py-5 bg-light">
      <div className="container text-center">
        <div className="row">
          {stats.map((item, i) => (
            <div key={i} className="col-md-4 mb-3">
              <h3 className="fw-bold">{item.number}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
