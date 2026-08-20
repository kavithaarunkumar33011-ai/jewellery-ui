import { Container, Row, Col, Card, Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // 1. Import Link for navigation

const categories = [
  { 
    id: 1, 
    name: "Aaram", 
    slug: "aaram", // 2. Add slug for URL
    images: ["/images/cat-aaram-1.jpg", "/images/cat-aaram-2.jpg", "/images/cat-aaram-3.jpg"] // 3. Change to images array
  },
  { 
    id: 2, 
    name: "Bangles", 
    slug: "bangles",
    images: ["/images/cat-bangles-1.jpg", "/images/cat-bangles-2.jpg", "/images/cat-bangles-3.jpg"]
  },
  { 
    id: 3, 
    name: "Rings", 
    slug: "rings",
    images: ["/images/cat-rings-1.jpg", "/images/cat-rings-2.jpg", "/images/cat-rings-3.jpg"]
  },
  { 
    id: 4, 
    name: "Necklaces", 
    slug: "necklaces",
    images: ["/images/cat-necklace-1.jpg", "/images/cat-necklace-2.jpg","/images/cat-necklace-3.jpg"]
  },
  { 
    id: 5, 
    name: "Chain", 
    slug: "chain",
    images: ["/images/cat-chain-1.jpg", "/images/cat-chain-2.jpg", "/images/cat-chain-3.jpg"]
  },
  { 
    id: 6, 
    name: "Earrings", 
    slug: "earrings",
    images: ["/images/cat-earrings-1.jpg", "/images/cat-earrings-2.jpg", "/images/cat-earrings-3.jpg"]
  },
  { 
    id: 7, 
    name: "Bridal Sets", 
    slug: "bridal-sets",
    images: ["/images/cat-bridal-1.jpg", "/images/cat-bridal-2.jpg", "/images/cat-bridal-3.jpg"]
  },
  { 
    id: 8, 
    name: "Long Haram", 
    slug: "long-haram",
    images: ["/images/cat-haram-1.jpg", "/images/cat-haram-2.jpg", "/images/cat-haram-3.jpg"]
  },
  { 
    id: 9, 
    name: "Choker", 
    slug: "choker",
    images: ["/images/cat-choker-1.jpg", "/images/cat-choker-2.jpg", "/images/cat-choker-3.jpg"]
  },
  { 
    id: 10, 
    name: "Traditional", 
    slug: "traditional",
    images: ["/images/cat-traditional-1.jpg", "/images/cat-traditional-2.jpg", "/images/cat-traditional-3.jpg"]
  },
];

export default function ShopByCategory() {
  return (
    <Container className="my-5">
      {/* HEADING */}
      <h2 style={{color: '#C71585', fontWeight: '700', fontFamily: 'Playfair Display'}}>
        Shop by Category
      </h2>
      <p style={{color: '#6c757d', marginBottom: '30px'}}>
        Choose from a wide range of categories to find the perfect jewelry for your needs.
      </p>

      {/* CATEGORY GRID */}
      <Row xs={2} sm={3} md={4} lg={5} className="g-4">
        {categories.map(cat => (
          <Col key={cat.id}>
            {/* 4. Wrap Card with Link so clicking opens new page */}
            <Link to={`/category/${cat.slug}`} style={{textDecoration: 'none'}}>
              <Card 
                className="border-0 shadow-sm" 
                style={{borderRadius: '12px', cursor: 'pointer', transition: '0.3s'}}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {/* 5. Replace single Img with Carousel for multiple images */}
                <Carousel 
                  controls={false} 
                  indicators={false} 
                  interval={2000} 
                  fade
                  style={{borderTopLeftRadius: '12px', borderTopRightRadius: '12px', overflow: 'hidden'}}
                >
                  {cat.images.map((img, i) => (
                    <Carousel.Item key={i}>
                      <Card.Img 
                        src={img} 
                        style={{height: '200px', objectFit: 'cover'}}
                      />
                    </Carousel.Item>
                  ))}
                </Carousel>

                <Card.Body className="text-center p-3">
                  <Card.Text 
                    style={{
                      fontWeight: '600', 
                      fontSize: '15px', 
                      color: cat.name === "Rings" ? '#C71585' : '#212529', 
                      margin: 0
                    }}
                  >
                    {cat.name}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
}