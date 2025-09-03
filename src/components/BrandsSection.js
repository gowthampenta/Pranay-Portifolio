import React from "react";
import "../styles/BrandsSection.css";

const brands = [
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737437/VENDASTA_utvsph.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737385/DATA_AI_xxt6ga.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737166/ACT_STUDENT_xiacss.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737470/CA_Technologies_b9j93j.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756741870/IBM_t8arj5.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737602/API_qu1hfu.jpg",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737625/Fortune_Brands_yygr3k.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737611/SunnyBrook_galzpl.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737426/ATB_financial_yjvw9f.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737455/divvyDose_bliie9.png",
  "https://res.cloudinary.com/dzbev5zdy/image/upload/v1756737290/FLIGHT_CENTRE_i2kygn.jpg",
];

function BrandsSection() {
  return (
    <section className="brands-section">
      {/* Animated background */}
      <div className="data-bg" aria-hidden="true"></div>

      <div className="container">
        <div className="brands-grid">
          {brands.map((src, i) => (
            <div className="brand-box" key={i}>
              <img src={src} alt={`Company ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsSection;
