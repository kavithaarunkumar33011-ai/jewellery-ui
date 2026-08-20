import { Carousel } from 'react-bootstrap';

export default function Banner() {
  return (
    <Carousel fade controls={true} indicators={true} interval={3500}>
      
      {/* 1. NECKLACE */}
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://media.istockphoto.com/id/1276740597/photo/indian-traditional-gold-necklace.jpg?s=612x612&w=0&k=20&c=OYp1k0OVJObYq9hqVK_r6NwYa_W54km4nya1R-ovIUY=" 
          alt="Necklace Collection"
          style={{height: '500px', objectFit: 'cover'}}
        />
        <Carousel.Caption>
          <h2 style={{fontFamily: 'Playfair Display', textShadow: '2px 2px 4px #000'}}>Royal Necklace Collection</h2>
          <p style={{textShadow: '1px 1px 2px #000'}}>Timeless elegance for weddings & festivals</p>
        </Carousel.Caption>
      </Carousel.Item>

      {/* 2. JUMKAS / EARRINGS */}
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://media.istockphoto.com/id/880013690/photo/traditional-jewellery-from-rajasthan-india.jpg?s=612x612&w=0&k=20&c=_-6JniRyTijhWGlhH4PxYwu1D2JhDH3A_1HFizNjHak=" 
          alt="Jumka Earrings"
          style={{height: '500px', objectFit: 'cover'}}
        />
        <Carousel.Caption>
          <h2 style={{fontFamily: 'Playfair Display', textShadow: '2px 2px 4px #000'}}>Traditional Jumkas</h2>
          <p style={{textShadow: '1px 1px 2px #000'}}>Handcrafted temple & kundan jumkas</p>
        </Carousel.Caption>
      </Carousel.Item>

      {/* 3. BANGLES - already have */}
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200" 
          alt="Bangles Collection"
          style={{height: '500px', objectFit: 'cover'}}
        />
        <Carousel.Caption>
          <h2 style={{fontFamily: 'Playfair Display', textShadow: '2px 2px 4px #000'}}>Gold Bangles</h2>
          <p style={{textShadow: '1px 1px 2px #000'}}>22K & 18K traditional bangles</p>
        </Carousel.Caption>
      </Carousel.Item>

      {/* 4. RINGS */}
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200" 
          alt="Rings Collection"
          style={{height: '500px', objectFit: 'cover'}}
        />
        <Carousel.Caption>
          <h2 style={{fontFamily: 'Playfair Display', textShadow: '2px 2px 4px #000'}}>Diamond Rings</h2>
          <p style={{textShadow: '1px 1px 2px #000'}}>Engagement & daily wear rings</p>
        </Carousel.Caption>
      </Carousel.Item>

    </Carousel>
  );
}