import React, { useState, useEffect } from "react";

function App() {
  const [ledgers, setLedgers] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [ledgerName, setLedgerName] = useState("");
  const [voucher, setVoucher] = useState({ description: "", amount: "", ledgerId: "" });

  const API_URL = "http://localhost:8000"; // change to Render backend URL after deploy

  // Fetch ledgers
  useEffect(() => {
    fetch(`${API_URL}/ledgers/`)
      .then(res => res.json())
      .then(data => setLedgers(data));
    
    fetch(`${API_URL}/vouchers/`)
      .then(res => res.json())
      .then(data => setVouchers(data));
  }, []);

  // Add Ledger
  const addLedger = async () => {
    const res = await fetch(`${API_URL}/ledgers/?name=${ledgerName}`, { method: "POST" });
    const data = await res.json();
    setLedgers([...ledgers, data]);
    setLedgerName("");
  };

  // Add Voucher
  const addVoucher = async () => {
    const res = await fetch(`${API_URL}/vouchers/?description=${voucher.description}&amount=${voucher.amount}&ledger_id=${voucher.ledgerId}`, { method: "POST" });
    const data = await res.json();
    setVouchers([...vouchers, data]);
    setVoucher({ description: "", amount: "", ledgerId: "" });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Tally Clone (Frontend)</h1>

      <h2>Ledgers</h2>
      <input
        value={ledgerName}
        onChange={e => setLedgerName(e.target.value)}
        placeholder="Ledger Name"
      />
      <button onClick={addLedger}>Add Ledger</button>
      <ul>
        {ledgers.map(l => <li key={l.id}>{l.name}</li>)}
      </ul>

      <h2>Vouchers</h2>
      <input
        value={voucher.description}
        onChange={e => setVoucher({ ...voucher, description: e.target.value })}
        placeholder="Description"
      />
      <input
        value={voucher.amount}
        onChange={e => setVoucher({ ...voucher, amount: e.target.value })}
        placeholder="Amount"
        type="number"
      />
      <select
        value={voucher.ledgerId}
        onChange={e => setVoucher({ ...voucher, ledgerId: e.target.value })}
      >
        <option value="">Select Ledger</option>
        {ledgers.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
      </select>
      <button onClick={addVoucher}>Add Voucher</button>

      <ul>
        {vouchers.map(v => (
          <li key={v.id}>{v.description} — ₹{v.amount} (Ledger {v.ledger_id})</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
