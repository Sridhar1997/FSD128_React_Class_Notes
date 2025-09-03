import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
function PPFConvert() {
  const [amount, setAmount] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const navigate=useNavigate()
  const interestRate = 7.1; // Example PPF rate (annual %)

  useEffect(() => {
    fetch("http://localhost:5000/ppfHistory")
      .then((res) => res.json())
      .then((data) => setHistory(data));
  }, []);

  const handleConvert = async (e) => {
    e.preventDefault();

    const maturity = (amount * Math.pow(1 + interestRate / 100, years)).toFixed(2);
    setResult(maturity);

   

    const entry = { amount, years, maturity };

    await fetch("http://localhost:5000/ppfHistory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    });

    setHistory([...history, entry]);
  };

  return (
    <div style={{ margin: "50px" }}>
      <h2>PPF Convert Page</h2>

       
      <form onSubmit={handleConvert}>

      
        <input
          type="number"
          placeholder="Enter Principal Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="number"
          placeholder="Enter Years"
          value={years}
          onChange={(e) => setYears(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Calculate</button>
      </form>

      {result && (
        <h3>Maturity Amount: ₹{result}</h3>
      )}

      <h3>Conversion History</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Amount</th>
            <th>Years</th>
            <th>Maturity</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h, i) => (
            <tr key={i}>
              <td>{h.amount}</td>
              <td>{h.years}</td>
              <td>{h.maturity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PPFConvert;
