// ...existing code...
import React from "react";

const ProfileCard = ({ image, name, email, description }) => (
  <div className="profile-card-wrapper">
    <div className="profile-card">
      <div className="profile-image-container">
        <img src={image} alt={name} className="profile-image" />
      </div>
      <div className="profile-content">
        <h3 className="profile-name">{name}</h3>
        <div className="profile-email">
          <strong>Email:</strong> {email}
        </div>
        <p className="profile-description">{description}</p>
        <div className="profile-button">
          <div>My Own experience in MBBS Abroad</div>
          <a
            href="https://www.youtube.com/watch?v=-0sW4T8wV_8"
            className="profile-button-text"
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch Video
          </a>
        </div>
      </div>
    </div>
  </div>
);

const HomePage = () => {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-title-container">
            <h1 className="hero-title">"GOLD STANDARD FOR MBBS ABROAD"</h1>
            <p className="hero-author">— Dr. Ashish Thorushe</p>
          </div>
        </div>
      </section>

      <section className="content">
        <div className="content-wrapper">
          <ProfileCard
            image={process.env.PUBLIC_URL + "/assets/profile image.jpeg"}
            name="Dr. Ashish Thorushe"
            email="thorusheashish@gmail.com"
            description="Hello, I'm Dr. Ashish Thorushe. I completed my MBBS from Privolzhsky Research Medical University, Nizhny Novgorod, Russia. Currently, I'm pursuing my FMG internship at Jawaharlal Nehru Medical College, Belgaum, India. I'm dedicated to building the Gold Standard for MBBS Abroad, empowering future medical aspirants with authentic guidance, real insights, and transparent resources."
          />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
// ...existing code...
