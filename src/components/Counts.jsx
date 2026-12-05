import React from "react";
import ScrollSection from '../components/ScrollSection'; 

const statsData = [
  {
    id: 1,
    value: "15+",
    label: "QR Types",
  },
  {
    id: 2,
    value: "4K",
    label: "PNG Output",
  },
  {
    id: 3,
    value: "100%",
    label: "Browser Based",
  },
  {
    id: 4,
    value: "99+",
    label: "User",
  },
];

function Counts() {
  return (
    <section className="sb-stats-section">  
           <div className="container position-relative">
        <div className="row card-area">
          {statsData.map((item) => (
            <div key={item.id} className="col-md-3 col-xs-12">
              <ScrollSection  className="qrn-reveal--zoom">
              <div className="sb-stat-card">
                <div className="sb-stat-value">{item.value}</div>
                <div className="sb-stat-divider" />
                <div className="sb-stat-label">{item.label}</div>
                
              </div>
              </ScrollSection>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Counts;