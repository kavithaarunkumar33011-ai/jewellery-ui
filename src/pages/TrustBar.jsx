import { Container } from 'react-bootstrap';

export default function TrustBar() {
  const messages = [
    { icon: "🤝", text: "Trusted by 1 Lakh+ Customers" },
    { icon: "🛡️", text: "Safe & Secure Delivery" },
    { icon: "💎", text: "Premium Quality" },
    { icon: "🌍", text: "International Shipping" },
  ];

  return (
    <div style={{
      background: 'linear-gradient(90deg, #800020, #A52A2A, #800020)',
      color: 'white',
      padding: '12px 0',
      overflow: 'hidden',
      whiteSpace: 'nowrap'
    }}>
      <div className="marquee">
        {[...messages, ...messages].map((item, i) => ( // duplicate for seamless loop
          <span key={i} style={{margin: '0 50px', fontWeight: '500', fontSize: '15px'}}>
            <span style={{marginRight: '8px'}}>{item.icon}</span>
            {item.text}
          </span>
        ))}
      </div>

      <style>{`
        .marquee {
          display: inline-block;
          animation: scroll-left 20s linear infinite;
        }
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}