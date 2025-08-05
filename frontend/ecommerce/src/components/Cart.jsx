
import { useEffect, useState } from "react";

export default function Cart() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const localCart = JSON.parse(localStorage.getItem("cart")) || [];
    setItems(localCart);
  }, []);

  return (
    <div>
      <h2>Your Cart (Local Only)</h2>

      {items.length === 0 && <p>🛒 Cart is empty</p>}

      {items.map((item, index) => (
        <div key={index}>
          Product ID: <strong>{item.productId}</strong> <br />
          Quantity: {item.quantity}
          <hr />
        </div>
      ))}
    </div>
  );
}
