import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer style={{backgroundColor: '#FFF8F3', paddingTop: '50px', alignItems: 'right', color: '#333'}}>
      <Container>
        <Row>
          {/* BRAND */}
          <Col md={3} className="mb-4">
            <h4 style={{color: '#800020', fontFamily: 'Playfair Display'}}>
              SRI PADMA JEWELLERY <br/>
              <small style={{fontSize: '12px', color: '#D4AF37'}}>GOLD COVERING WORKS</small>
            </h4>
            <p style={{fontSize: '14px', marginTop: '15px'}}>
              Our trusted destination for premium 1 gram gold and imitation jewellery. 
              Designed with tradition, crafted with care, and delivered with trust.
            </p>
          </Col>

          {/* HELP */}
          <Col md={2} className="mb-4">
            <h6 style={{fontWeight: '600', letterSpacing: '1px'}}>HELP</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Contact Us</a></li>
              <li><a href="#" className="footer-link">Shipping Policy</a></li>
              <li><a href="#" className="footer-link">Refund Policy</a></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
            </ul>
          </Col>

          {/* QUICK LINKS */}
          <Col md={2} className="mb-4">
            <h6 style={{fontWeight: '600', letterSpacing: '1px'}}>QUICK LINKS</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Shop</a></li>
              <li><a href="#" className="footer-link">About Us</a></li>
              <li><a href="#" className="footer-link">Our Stores</a></li>
              <li><a href="#" className="footer-link">My Orders</a></li>
              <li><a href="#" className="footer-link">My Account</a></li>
            </ul>
          </Col>

          {/* DISCOVER */}
          <Col md={2} className="mb-4">
            <h6 style={{fontWeight: '600', letterSpacing: '1px'}}>DISCOVER</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Best Selling</a></li>
              <li><a href="#" className="footer-link">New Arrivals</a></li>
              <li><a href="#" className="footer-link">On Sale</a></li>
              <li><a href="#" className="footer-link">1 Gram Chains</a></li>
              <li><a href="#" className="footer-link">Bridal Collection</a></li>
            </ul>
          </Col>
        </Row>

        <hr style={{borderColor: '#ddd'}}/>

        <div className="text-center pb-3" style={{fontSize: '13px'}}>
          © 2026 Your Brand Name | Designed, Developed & Maintained by You
        </div>
      </Container>

      <style>{`
        .footer-link {
          color: #555;
          text-decoration: none;
          font-size: 14px;
          line-height: 2;
        }
        .footer-link:hover {
          color: #800020;
          text-decoration: underline;
        }
      `}</style>
    </footer>
  );
}