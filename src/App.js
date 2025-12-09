import React, { useRef } from 'react';
import './index.css';
import flowersImage from './download_edited.avif'
// Naya import: ContactForm ko shamil kiya gaya
import ContactForm from './ContactForm'; // Yaqeen karien path sahih ho

const App = () => {
  // 2. Carousel track ko access karne ke liye ref banaya gaya
  const carouselRef = useRef(null);

  // 3. Left scroll function
  const scrollLeft = () => {
    if (carouselRef.current) {
      // 300px left scroll (can be adjusted)
      carouselRef.current.scrollBy({
        left: -300, 
        behavior: 'smooth'
      });
    }
  };

  // 4. Right scroll function
  const scrollRight = () => {
    if (carouselRef.current) {
      // 300px right scroll (can be adjusted)
      carouselRef.current.scrollBy({
        left: 300, 
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="app-container">
      {/* Navigation Bar - (Unchanged) */}
      <nav className="navbar">
        <div className="logo-container">
          <div className="logo-box">
            <span className="logo-text">R-S</span>
          </div>
        </div>

        <ul className="nav-links">
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#who">Who We Are</a></li>
          <li><a href="#product">Product</a></li>
          <li><a href="#projects">Projects</a></li>
        </ul>

        <div className="nav-actions">
          <div className="login-btn">
            {/* User Icon SVG */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span>Log In</span>
          </div>
          
          <div className="cart-icon">
            {/* Shopping Bag SVG */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-purple">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span className="cart-badge">0</span>
          </div>
        </div>
      </nav>

      {/* Hero Section - (Unchanged) */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="content-box">
            <h1>WELCOME TO RISING STAR</h1>
            <p>
              Welcome visitors to your site with a short, engaging introduction. 
              Double click to edit and add your own text.
            </p>
            <button className="cta-button">Start Now</button>
          </div>
        </div>
      </section>

      {/* About Section - (Unchanged) */}
      <section className="about-section" id="who">
        <div className="about-container">
          
          {/* Left Side: Text Mask Image */}
          <div className="about-image-mask">
            <div className="masked-text"></div>
          </div>

          {/* Right Side: Content */}
          <div className="about-content">
            <h2>About Our Organization</h2>
            <p>
              Rising Stars of Baltimore is dedicated to enriching the lives of 
              underprivileged youth in Baltimore through the love of basketball. 
              We believe that opportunity and access should not end when the sun goes down.
            </p>
            <p>
              Our mission is to install LED lights on basketball hoops across 
              low-income neighborhoods, empowering aspiring basketball players 
              to practice their passion without the constraints of daylight. By 
              illuminating the courts, we aim to foster a safe, inclusive, and 
              vibrant community where every child has the chance to become a 
              Rising Star. We strive to brighten the path to their dreams, 
              nurturing their skills, resilience, and teamwork, one lit hoop at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Sale / Promo Section - (Unchanged) */}
      <section className="sale-section" id="product">
        <div className="sale-content">
          <h3 className="sale-subtitle">- Final Sale -</h3>
          <h2 className="sale-title">Get 30% Off</h2>
          <button className="sale-btn">Shop Now</button>
        </div>
      </section>

      {/* Our Clients Section - (Unchanged) */}
      <section className="clients-section" id="projects">
        <h3 className="section-title">OUR CLIENTS</h3>
        
        <div className="clients-grid-container">
          {/* Row 1 */}
          <div className="client-box box-border-right box-border-bottom">
            <span className="logo-latch">Latch.</span>
          </div>
          
          <div className="client-box box-border-right box-border-bottom">
             <span className="logo-horizon">HORIZON</span>
          </div>
          
          <div className="client-box box-border-bottom">
            <div className="logo-collective-wrapper">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path>
                <path d="M10 9l4 6"></path>
                <path d="M14 9l-4 6"></path>
              </svg>
              <span className="logo-collective">collective</span>
            </div>
          </div>

          {/* Row 2 */}
          <div className="client-box box-border-right">
            <span className="logo-pjk">P J K</span>
          </div>
          
          <div className="client-box box-border-right">
            <div className="logo-tiles-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#555">
                <rect x="2" y="2" width="9" height="9"></rect>
                <rect x="13" y="2" width="9" height="9"></rect>
                <rect x="2" y="13" width="9" height="9"></rect>
                <rect x="13" y="13" width="9" height="9"></rect>
              </svg>
              <span className="logo-pan">Pan Tiles</span>
            </div>
          </div>
          
          <div className="client-box">
             <div className="logo-mowerr-wrapper">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                 <polyline points="7 13 12 18 17 13"></polyline>
                 <polyline points="7 6 12 11 17 6"></polyline>
               </svg>
               <span className="logo-mowerr">MOWERR</span>
             </div>
          </div>
        </div>
      </section>
      
      {/* NEW ARRIVALS SECTION (from your image) */}
      <section className="new-arrivals-section">
        <h2 className="new-arrivals-title">New Arrivals</h2>
        
        <div className="new-arrivals-grid">
          
          {/* Product 1: Vase with Flowers - with Quick View Hover */}
          <div className="product-card">
            <div className="product-image-container">
              {/* NOTE: Replace this URL with your actual image path */}
              <img 
                src={flowersImage}
                alt="Vase with Flowers on a table" 
                className="product-image"
              />
              <div className="quick-view-overlay">
                <span>Quick View</span>
              </div>
            </div>
          </div>
          
          {/* Product 2: Purple Tote Bag */}
          <div className="product-card">
            <div className="product-image-container">
              {/* NOTE: Replace this URL with your actual image path */}
              <img 
                src={flowersImage}
                alt="Purple Tote Bag" 
                className="product-image"
              />
              <div className="quick-view-overlay">
                <span>Quick View</span>
              </div>
              
            </div>
          </div>
          
        </div>
      </section>
      {/* --- New Arrivals Section Ends Here --- */}

      {/* --- SPECIAL OFFERS SECTION (Based on your image) --- */}
      <section className="special-offers-section">
        <div className="special-offers-header">
          <h2 className="section-title-special-offers">Special Offers</h2>
          <button className="shop-all-btn">Shop All</button>
        </div>
        
        <div className="product-carousel-container">
          {/* 5. onClick event ke saath Left Arrow button */}
          <button className="carousel-arrow left-arrow" onClick={scrollLeft}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          
          {/* 6. ref ko product-carousel-track div mein attach kiya gaya */}
          <div className="product-carousel-track" ref={carouselRef}>
            
            {/* Product 1: Ceramic Flower Vase (Best Seller) */}
            <div className="product-offer-card">
              <div className="product-image-box">
                <img 
                  src={flowersImage} 
                  alt="Ceramic Flower Vase" 
                  className="product-image-offer" 
                />
                <span className="product-badge best-seller-badge">Best Seller</span>
              </div>
              <p className="product-name">Ceramic Flower Vase</p>
              <p className="product-price">$270.00</p>
              <button className="add-to-cart-btn purple-btn">Add to Cart</button>
            </div>
            
            {/* Product 2: Minimalist Tote Bag */}
            <div className="product-offer-card">
              <div className="product-image-box">
                {/* Placeholder Image for Tote Bag (Light Purple) */}
                <div className="placeholder-image bg-lavender"></div> 
              </div>
              <p className="product-name">Minimalist Tote Bag</p>
              <p className="product-price">$20.00</p>
              <button className="add-to-cart-btn purple-btn">Add to Cart</button>
            </div>
            
            {/* Product 3: Hydrating Eye Serum - Pre Order */}
            <div className="product-offer-card">
              <div className="product-image-box">
                {/* Placeholder Image for Serum (Orange with white label) */}
                <div className="placeholder-image bg-orange-serum"></div>
              </div>
              <p className="product-name">Hydrating Eye Serum - Pre Order</p>
              <p className="product-price">$56.00</p>
              <button className="add-to-cart-btn pre-order-btn">Pre-Order</button>
            </div>
            
            {/* Product 4: Knitted Golf Sweater */}
            <div className="product-offer-card">
              <div className="product-image-box">
                {/* Placeholder Image for Sweater (Green) */}
                <div className="placeholder-image bg-green-sweater"></div>
              </div>
              <p className="product-name">Knitted Golf Sweater</p>
              <p className="product-price">$275.00</p>
              <button className="add-to-cart-btn purple-btn">Add to Cart</button>
            </div>
            
            {/* Product 5: Round Eyeglasses (New) */}
            <div className="product-offer-card">
              <div className="product-image-box">
                {/* Placeholder Image for Eyeglasses (Black/White) */}
                <div className="placeholder-image bg-white-glasses"></div>
                <span className="product-badge new-badge">New</span>
              </div>
              <p className="product-name">Round Eyeglasses</p>
              <p className="product-price">$80.00</p>
              <button className="add-to-cart-btn purple-btn">Add to Cart</button>
            </div>
            
            {/* Extra 7 Products (Total 12) for Scroll Effect */}
            {[...Array(7)].map((_, i) => (
              <div key={`extra-${i}`} className="product-offer-card">
                  <div className="product-image-box">
                    <div className="placeholder-image bg-extra"></div>
                  </div>
                  <p className="product-name">Extra Product {i + 1}</p>
                  <p className="product-price">$10.00</p>
                  <button className="add-to-cart-btn purple-btn">Add to Cart</button>
              </div>
            ))}
            
          </div>
          
          {/* 7. onClick event ke saath Right Arrow button */}
          <button className="carousel-arrow right-arrow" onClick={scrollRight}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </section>

      {/* --- CONTACT FORM SECTION START --- */}
      {/* Naya component yahan shamil kiya gaya */}
      <ContactForm />
      {/* --- CONTACT FORM SECTION END --- */}
      
    </div>
  );
};

export default App;