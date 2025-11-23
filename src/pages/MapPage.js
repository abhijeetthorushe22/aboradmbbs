import React from "react";

const MapPage = () => {
  const cities = [
    { name: "Saint Petersburg", x: 150, y: 120, color: "#dc2626" },
    { name: "Veliky Novgorod", x: 130, y: 140, color: "#10b981" },
    { name: "Moscow", x: 200, y: 180, color: "#dc2626" },
    { name: "Tambov", x: 220, y: 220, color: "#8b5cf6" },
    { name: "Nizhny Novgorod", x: 250, y: 180, color: "#1e40af" },
    { name: "Yochkar Ola", x: 280, y: 190, color: "#eab308" },
    { name: "Perm", x: 320, y: 200, color: "#ec4899" },
    { name: "Novotcherkassk", x: 180, y: 280, color: "#f59e0b" },
    { name: "Stavropol", x: 200, y: 320, color: "#10b981" },
    { name: "Saratov", x: 260, y: 260, color: "#f59e0b" },
    { name: "Astrakhan", x: 280, y: 340, color: "#f59e0b" },
  ];

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <div className="breadcrumbs">
            <a href="#" className="breadcrumb-link">
              Main
            </a>{" "}
            /{" "}
            <a href="#" className="breadcrumb-link">
              Global Medical Education
            </a>
          </div>
          <h1 className="hero-title">GLOBAL MEDICAL EDUCATION</h1>
        </div>
      </section>

      <section className="content">
        <div className="content-wrapper">
          <h2 className="section-title">
            Global Medical Education Destinations
          </h2>

          <p className="section-text">
            Explore the geographical distribution of our partner medical institutions worldwide. Each location highlighted represents a destination where you can pursue world-class medical education and training in various healthcare professions.
          </p>

          <div className="map-container">
            <svg className="map-svg" viewBox="0 0 500 400">
              {/* Simplified Russia outline */}
              <path
                d="M 50 50 L 450 50 L 450 350 L 400 350 L 380 330 L 350 340 L 320 330 L 300 350 L 280 340 L 260 350 L 240 340 L 220 350 L 200 340 L 180 350 L 160 340 L 140 350 L 120 340 L 100 350 L 80 340 L 60 350 L 50 330 Z"
                fill="#dbeafe"
                stroke="#1e40af"
                strokeWidth="2"
              />

              {/* Additional regions for more detail */}
              <path
                d="M 200 180 L 300 180 L 320 200 L 340 190 L 360 200 L 380 190 L 400 200 L 420 190 L 440 200 L 450 220 L 440 240 L 420 260 L 400 280 L 380 300 L 360 320 L 340 340 L 320 350 L 300 340 L 280 350 L 260 340 L 240 350 L 220 340 L 200 350 L 180 340 L 160 350 L 140 340 L 120 350 L 100 340 L 80 350 L 60 340 L 50 320 L 60 300 L 80 280 L 100 260 L 120 240 L 140 220 L 160 200 L 180 180 L 200 180 Z"
                fill="#bfdbfe"
                stroke="#1e40af"
                strokeWidth="1"
              />

              {/* City markers */}
              {cities.map((city, index) => (
                <g key={index}>
                  <circle
                    cx={city.x}
                    cy={city.y}
                    className="city-dot"
                    fill={city.color}
                  />
                  <text
                    x={city.x}
                    y={city.y - 15}
                    className="city-label"
                    fill={city.color}
                  >
                    {city.name}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="section-text">
            <h3
              style={{
                fontSize: "24px",
                fontWeight: "600",
                color: "#1e3a8a",
                marginBottom: "20px",
              }}
            >
              Medical Education Hubs
            </h3>
            <div className="grid grid-cols-2" style={{ marginTop: "30px" }}>
              <div>
                <h4 style={{ color: "#374151", marginBottom: "15px" }}>
                  North America
                </h4>
                <ul style={{ color: "#6b7280", lineHeight: "1.8" }}>
                  <li>Harvard Medical School - Boston, MA</li>
                  <li>Johns Hopkins School of Medicine - Baltimore, MD</li>
                  <li>Mayo Clinic Alix School of Medicine - Rochester, MN</li>
                  <li>Stanford University School of Medicine - Stanford, CA</li>
                  <li>University of Pennsylvania Perelman School of Medicine - Philadelphia, PA</li>
                </ul>
              </div>
              <div>
                <h4 style={{ color: "#374151", marginBottom: "15px" }}>
                  Europe & Asia
                </h4>
                <ul style={{ color: "#6b7280", lineHeight: "1.8" }}>
                  <li>University of Oxford Medical Sciences - Oxford, UK</li>
                  <li>Imperial College London Faculty of Medicine - London, UK</li>
                  <li>Karolinska Institute - Stockholm, Sweden</li>
                  <li>University of Toronto Faculty of Medicine - Toronto, Canada</li>
                  <li>University of California, San Francisco School of Medicine - San Francisco, CA</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MapPage;

