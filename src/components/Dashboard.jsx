import { useCurrency } from "../context/CurrencyContext";
import { useFetch } from "../hooks/useFetch";
import CryptoCard from "./CryptoCard";

export default function Dashboard() {
  const { currency } = useCurrency();
const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=${currency}`;

//   const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=${currency}`;
  const { data, loading, error } = useFetch(url, 10000); // auto-refresh every 10s

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div className="dashboard">
      <CryptoCard name="Bitcoin" symbol="btc" price={data.bitcoin[currency]} />
      <CryptoCard name="Ethereum" symbol="eth" price={data.ethereum[currency]} />
      <CryptoCard name="Dogecoin" symbol="doge" price={data.dogecoin[currency]} />
    </div>
  );
}
