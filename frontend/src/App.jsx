import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/products.php")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("API error:", err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Products</h1>

      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} — {p.price.toLocaleString()} đ
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
