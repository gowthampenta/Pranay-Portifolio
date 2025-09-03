import React from "react";
import "../styles/SkillsSection.css";

/* --- helpers for SVG arcs --- */
function polar(cx, cy, r, aDeg) {
  const a = (Math.PI / 180) * aDeg;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function arcRingD(cx, cy, rOuter, rInner, startDeg, endDeg) {
  // build donut-slice path from startDeg -> endDeg (degrees)
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const dir = endDeg > startDeg ? 1 : 0;

  const p1 = polar(cx, cy, rOuter, startDeg);
  const p2 = polar(cx, cy, rOuter, endDeg);
  const p3 = polar(cx, cy, rInner, endDeg);
  const p4 = polar(cx, cy, rInner, startDeg);

  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${large} ${dir} ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${large} ${1 - dir} ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ");
}

export default function SkillsSection() {
  // Stage (Figma-like)
  const STAGE_W = 1262;

  // Wheel sizes (from your Figma specs)
  const W = 628;
  const H = 628;
  const CX = W / 2;
  const CY = H / 2;
  const R_OUT = 314; // outer radius
  const R_IN = 168;  // inner radius (half of 336px inner circle)

  // gentle gap so arcs don't overlap visually too tightly
  const GAP = 6;

  // 3 arcs (angles chosen to match the visual in your Figma)
  // note: angles use degrees with zero to the right and increasing clockwise
  const arc1 = [210 + GAP, 330 - GAP]; // yellow (left-top)
  const arc2 = [330 + GAP, 450 - GAP]; // red (right-top) - 450° == 90°
  const arc3 = [ 90 + GAP, 210 - GAP]; // blue (bottom)

  return (
    <section className="skills-section">
      <div className="skills-stage" style={{ width: STAGE_W }}>
        <h3 className="skills-title">Skills</h3>

        {/* wheel container (positioned in stage) */}
        <div className="wheel" style={{ width: W, height: H }}>
          <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="wheel-svg">
            {/* three donut arcs */}
            <path d={arcRingD(CX, CY, R_OUT, R_IN, arc1[0], arc1[1])} fill="#F3B61F" />
            <path d={arcRingD(CX, CY, R_OUT, R_IN, arc2[0], arc2[1])} fill="#EF6A6A" />
            <path d={arcRingD(CX, CY, R_OUT, R_IN, arc3[0], arc3[1])} fill="#4C77E6" />

            {/* curved text guide paths (mid radius) */}
            <defs>
              <path id="p1" d={
                `M ${polar(CX, CY, (R_OUT+R_IN)/2, arc1[0]).x} ${polar(CX, CY, (R_OUT+R_IN)/2, arc1[0]).y}
                 A ${(R_OUT+R_IN)/2} ${(R_OUT+R_IN)/2} 0 0 1 ${polar(CX, CY, (R_OUT+R_IN)/2, arc1[1]).x} ${polar(CX, CY, (R_OUT+R_IN)/2, arc1[1]).y}`
              } />
              <path id="p2" d={
                `M ${polar(CX, CY, (R_OUT+R_IN)/2, arc2[0]).x} ${polar(CX, CY, (R_OUT+R_IN)/2, arc2[0]).y}
                 A ${(R_OUT+R_IN)/2} ${(R_OUT+R_IN)/2} 0 0 1 ${polar(CX, CY, (R_OUT+R_IN)/2, arc2[1]).x} ${polar(CX, CY, (R_OUT+R_IN)/2, arc2[1]).y}`
              } />
              <path id="p3" d={
                `M ${polar(CX, CY, (R_OUT+R_IN)/2, arc3[0]).x} ${polar(CX, CY, (R_OUT+R_IN)/2, arc3[0]).y}
                 A ${(R_OUT+R_IN)/2} ${(R_OUT+R_IN)/2} 0 0 1 ${polar(CX, CY, (R_OUT+R_IN)/2, arc3[1]).x} ${polar(CX, CY, (R_OUT+R_IN)/2, arc3[1]).y}`
              } />
            </defs>

            {/* curved labels on arcs */}
            <text className="arc-text arc-text--yellow">
              <textPath href="#p1" startOffset="10%">STRATEGY &amp; LEADERSHIP</textPath>
            </text>
            <text className="arc-text arc-text--red">
              <textPath href="#p2" startOffset="12%">CORE DATA CAPABILITIES</textPath>
            </text>
            <text className="arc-text arc-text--blue">
              <textPath href="#p3" startOffset="10%">FUNCTIONAL COLLABORATION</textPath>
            </text>

            {/* inner circle fill */}
            <circle cx={CX} cy={CY} r={R_IN} fill="#0B6B86" />
          </svg>

          {/* center label overlay (keeps crisp text) */}
          <div className="center-label">
            <div className="center-line1">AI Data</div>
            <div className="center-line2">Strategist</div>
          </div>
        </div>

        {/* --- skill pills (absolute placed in the stage) --- */}
        <div className="pill pill-1">Data Strategy</div>
        <div className="pill pill-2">AI/ML-First Transformation</div>
        <div className="pill pill-3">Inspire &amp; Lead high-performing teams</div>
        <div className="pill pill-4">Data-driven decision making</div>

        <div className="pill pill-5">Data Architecture</div>
        <div className="pill pill-6">Data Modeling</div>
        <div className="pill pill-7">Data Governance</div>
        <div className="pill pill-8">Advanced Analytics – Business Intelligence</div>

        <div className="pill pill-9">Cross-functional Collaboration</div>
        <div className="pill pill-10">Cross-functional Analytics</div>
      </div>
    </section>
  );
}
