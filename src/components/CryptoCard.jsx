// src/components/CryptoCard.jsx
export default function CryptoCard({ name, price, symbol }) {
  return (
    <div className="crypto-card">
      <h2>
        {name} ({symbol.toUpperCase()})
      </h2>
      <p className="price">{price}</p>
    </div>
  );
}
