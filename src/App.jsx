import Dashboard from "./components/Dashboard";
import { CurrencyProvider, useCurrency } from "./context/CurrencyContext";
import "./App.css";

function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="currency-selector">
      <label>Select Currency: </label>
      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value="usd">USD ($)</option>
        <option value="inr">INR (₹)</option>
        <option value="gbp">GBP (£)</option>
      </select>
    </div>
  );
}

function AppContent() {
  return (
    <div className="app-container">
      <h1>Crypto Price Tracker</h1>
      <CurrencySelector />
      <Dashboard />
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <AppContent />
    </CurrencyProvider>
  );
}
