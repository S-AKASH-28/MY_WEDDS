
import '../App.css'

function Home() {
  return (
    <div className="website">

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          MY <span>WEDDS</span>
        </div>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/explore-teams">Explore Teams</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
        </div>

        <div className="nav-buttons">
          <a href="/login" className="login-btn">Login</a>
          <a href="/signup" className="register-btn">
            Get Started
          </a>
        </div>
      </nav>


      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">

          <p className="hero-tag">
            EVERY MOMENT DESERVES TO BE SPECIAL
          </p>

          <h1>
            Your day, your kind
            <span> of beautiful.</span>
          </h1>

          <p className="hero-description">
            Find the right people to bring your celebrations
            to life. Discover event teams, explore their work
            and plan your special moments with ease.
          </p>

          <div className="hero-buttons">
            <a href="/explore-teams" className="explore-btn">
              Explore Event Teams
            </a>

            <a href="/signup" className="learn-btn">
              Join MY WEDDS
            </a>
          </div>

        </div>
        {/* Wedding Image */}
        <div className="hero-image">
        <img
           src="/images/wedding-hero.jpg"
           alt="Beautiful outdoor wedding decoration"
        />
      </div>

    </section>


      {/* Introduction */}
      <section className="intro-section" id="about">
        <p className="section-tag">A LITTLE ABOUT US</p>

        <h2>
          Bringing your celebrations
          <span> a little closer to perfect.</span>
        </h2>

        <p>
          From intimate gatherings to grand celebrations,
          discover talented professionals who make every
          occasion meaningful.
        </p>
      </section>


      {/* Services */}
      <section className="services-section" id="services">
        <p className="section-tag">EXPLORE WHAT YOU NEED</p>

        <h2>Everything for your special day</h2>

        <div className="service-grid">

          <div className="service-card">
            <h3>Event Decoration</h3>
            <p>Beautiful spaces made memorable.</p>
          </div>

          <div className="service-card">
            <h3>Photography</h3>
            <p>Moments captured forever.</p>
          </div>

          <div className="service-card">
            <h3>Catering</h3>
            <p>Good food for happy gatherings.</p>
          </div>

          <div className="service-card">
            <h3>Event Planning</h3>
            <p>Thoughtful planning, less stress.</p>
          </div>

        </div>
      </section>


      {/* Footer */}
      <footer className="footer">
        <h2>MY WEDDS</h2>
        <p>Making special moments easier to plan.</p>
        <p>© 2026 MY WEDDS. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default Home
