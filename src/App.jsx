
import { useState } from "react";
import "./App.css";

function App() {
  // Store the input values
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");

  // Store calculation results
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [error, setError] = useState("");

  // Calculate monthly EMI
  const calculateEMI = () => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    // Input validation
    if (
      amount.trim() === "" ||
      rate.trim() === "" ||
      tenure.trim() === ""
    ) {
      setError("Please fill in all the fields.");
      setEmi(null);
      setTotalInterest(null);
      return;
    }

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      setError("Please enter valid positive values. Interest rate cannot be negative.");
      setEmi(null);
      setTotalInterest(null);
      return;
    }

    if (principal > 1000000000 || annualRate > 100 || years > 50) {
      setError("Please enter values within the allowed limits.");
      setEmi(null);
      setTotalInterest(null);
      return;
    }

    // Convert annual interest rate into monthly rate
    const monthlyRate = annualRate / 12 / 100;

    // Convert years into months
    const months = years * 12;

    let monthlyEMI;

    // EMI calculation
    if (monthlyRate === 0) {
      monthlyEMI = principal / months;
    } else {
      monthlyEMI =
        (principal *
          monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
    }

    // Calculate total interest
    const totalPayment = monthlyEMI * months;
    const interest = totalPayment - principal;

    setEmi(monthlyEMI);
    setTotalInterest(interest);
    setError("");
  };

  // Format amount in Indian currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="app">
      <div className="calculator">
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">
          Calculate your monthly loan payments easily.
        </p>

        <div className="input-group">
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            min="1"
            placeholder="Enter loan amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Annual Interest Rate (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            step="0.01"
            placeholder="Enter interest rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            min="0.01"
            max="50"
            step="0.01"
            placeholder="Enter tenure in years"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
        </div>

        <button onClick={calculateEMI}>
          Calculate EMI
        </button>

        {error && <p className="error">{error}</p>}

        {emi !== null && (
          <div className="results">
            <h2>Calculation Results</h2>

            <div className="result-box">
              <span>Monthly EMI</span>
              <h3>{formatCurrency(emi)}</h3>
            </div>

            <div className="result-box">
              <span>Total Interest Payable</span>
              <h3>{formatCurrency(totalInterest)}</h3>
            </div>
          </div>
        )}

        <p className="footer">
          Simple Loan EMI Calculator
        </p>
      </div>
    </div>
  );
}

export default App;
