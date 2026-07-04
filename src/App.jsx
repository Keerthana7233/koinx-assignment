import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>KoinX Tax Loss Harvesting</h1>

      <div className="cards">
        <div className="card">
          <h2>Pre Harvesting</h2>
          <p>Profits: ₹12000</p>
          <p>Losses: ₹5000</p>
          <h3>Net Gains: ₹7000</h3>
        </div>

        <div className="card blue">
          <h2>After Harvesting</h2>
          <p>Profits: ₹6000</p>
          <p>Losses: ₹5800</p>
          <h3>Net Gains: ₹200</h3>
        </div>
      </div>

      <h2>Holdings</h2>

      <table>
        <thead>
          <tr>
            <th>Select</th>
            <th>Asset</th>
            <th>Short Gain</th>
            <th>Long Gain</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td><input type="checkbox" /></td>
            <td>ETH</td>
            <td>₹500</td>
            <td>-₹1000</td>
          </tr>

          <tr>
            <td><input type="checkbox" /></td>
            <td>BTC</td>
            <td>₹2000</td>
            <td>₹1000</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default App;