import './about.css'

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About Us</h1>
        <p className="about-subtitle">Your Trusted E-commerce Partner</p>
        
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2024, Ecommerce has grown from a small startup to a leading online marketplace. 
            Our journey began with a simple mission: to make quality products accessible to everyone, 
            everywhere. Today, we serve millions of customers worldwide, offering a wide range of products 
            from electronics to fashion, home goods to beauty products.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            At Ecommerce, we believe that shopping should be easy, enjoyable, and affordable. 
            Our mission is to provide customers with the best shopping experience by offering:
          </p>
          <ul className="about-list">
            <li>High-quality products at competitive prices</li>
            <li>Fast and reliable shipping</li>
            <li>Exceptional customer service</li>
            <li>A secure and user-friendly shopping platform</li>
            <li>Sustainable and ethical business practices</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Customer First</h3>
              <p>We prioritize our customers' needs and strive to exceed their expectations every day.</p>
            </div>
            <div className="value-card">
              <h3>Innovation</h3>
              <p>We continuously improve our platform and services to provide the best shopping experience.</p>
            </div>
            <div className="value-card">
              <h3>Integrity</h3>
              <p>We conduct business with honesty, transparency, and ethical practices.</p>
            </div>
            <div className="value-card">
              <h3>Quality</h3>
              <p>We ensure that every product meets our high standards of quality and reliability.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Team</h2>
          <p>
            Our team consists of passionate individuals dedicated to making your shopping experience 
            exceptional. From our customer service representatives to our logistics experts, everyone 
            at Ecommerce works together to deliver the best service possible.
          </p>
        </section>

        <section className="about-section">
          <h2>Contact Us</h2>
          <p>
            Have questions or feedback? We'd love to hear from you! Reach out to us through our 
            contact page or email us at support@ecommerce.com. Our team is here to help you 24/7.
          </p>
        </section>
      </div>
    </div>
  )
}

export default About
