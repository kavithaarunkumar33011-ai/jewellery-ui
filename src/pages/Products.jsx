import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';


const products = [
  // NECKLACES
  {
    id: 1,
    name: "Royal Temple Necklace",
    category: "Necklace",
    price: 45999,
    image: "/images/necklace1.jpg",
    tag: "Bestseller"
  },
  {
    id: 2,
    name: "Diamond Choker Set",
    category: "Necklace",
    price: 78999,
    image: "/images/necklace2.jpg",
    tag: "New"
  },

  // EARRINGS / JUMKAS
  {
    id: 3,
    name: "Kundan Jumka Earrings",
    category: "Earrings",
    
    image: "/images/jumka1.jpg",
    tag: "Trending"
  },
  {
    id: 4,
    name: "Gold Stud Earrings",
    category: "Earrings",
    
    image: "/images/earring1.jpg",
    tag: ""
  },

  // BANGLES
  {
    id: 5,
    name: "22K Gold Bangles Set",
    category: "Bangles",
    
    image: "/images/bangles1.jpg",
    tag: "Bestseller"
  },
  {
    id: 6,
    name: "Diamond Bangles",
    category: "Bangles",
   
    image: "/images/bangles2.jpg",
    tag: ""
  },

  // RINGS
  {
    id: 7,
    name: "Solitaire Diamond Ring",
    category: "Rings",
    
    image: "/images/ring1.jpg",
    tag: "New"
  },
  {
    id: 8,
    name: "Traditional Gold Ring",
    category: "Rings",
    
    image: "/images/ring2.jpg",
    tag: ""
  },
];

export default function Products() {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4" style={{fontFamily: 'Playfair Display', color: '#800020'}}>
        Our Collections
      </h2>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {products.map(product => (
          <Col key={product.id}>
            <Card className="h-100 shadow-sm border-0" style={{borderRadius: '12px'}}>
              <div style={{position: 'relative'}}>
                <Card.Img
                  variant="top"
                  src={product.image_url}
                  style={{height: '250px', objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px'}}
                />
                {product.tag &&
                  <Badge bg="warning" text="dark" style={{position: 'absolute', top: '10px', right: '10px'}}>
                    {product.tag}
                  </Badge>
                }
              </div>

              <Card.Body className="d-flex flex-column">
                <Badge bg="light" text="dark" className="mb-2 align-self-start">{product.category}</Badge>
                <Card.Title style={{fontSize: '16px', fontWeight: '600'}}>{product.name}</Card.Title>
                
                
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}