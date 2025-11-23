import React from "react";
import { colleges } from "../data/colleges";

const UniversitiesPage = () => {
  return (
    <div>
      <section className="content">
        <div className="content-wrapper">
          <h2 className="colleges-section-title">Top Medical Schools</h2>
          <p className="colleges-section-subtitle">
            Explore prestigious medical institutions worldwide
          </p>

          <div className="colleges-grid">
            {colleges.map((college, index) => (
              <div
                key={index}
                className="college-card"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div
                  className="college-logo"
                  style={{ backgroundColor: college.color }}
                >
                  {college.logo}
                </div>
                <div className="college-info">
                  <h3 className="college-name">{college.name}</h3>
                  <a
                    href={college.youtubeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="college-video-link"
                  >
                    <span className="youtube-icon">▶️</span>
                    Watch Video
                  </a>
                </div>
              </div>
            ))}

            {/* Coming Soon Card */}
            <div
              className="college-card coming-soon-card"
              style={{
                animationDelay: `${colleges.length * 0.1}s`,
              }}
            >
              <div
                className="college-logo"
                style={{ backgroundColor: "#9ca3af" }}
              >
                🎓
              </div>
              <div className="college-info">
                <h3 className="college-name">More Universities</h3>
                <span className="coming-soon-text">Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UniversitiesPage;
