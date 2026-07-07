import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <p className="greeting">
          👋 Hello, I'm
        </p>

        <h1 className="hero-name">
          ISHA RANI
        </h1>

        <h2 className="hero-title">
          Full Stack Developer
        </h2>

        <p className="hero-description">
          Building modern, responsive and user-focused web
          applications using React, .NET and Blazor.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Download Resume
          </button>

          <button className="secondary-btn">
            Contact Me
          </button>

        </div>

        <div className="social-links">

          GitHub

          LinkedIn

          Email

        </div>

      </div>

      <div className="hero-right">

        <div className="image-box">

          YOUR PHOTO

        </div>

      </div>

    </section>
  );
}

export default Hero;