import { useEffect, useState } from "react";
import useCart from "../hooks/useCart";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const { addItem } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    }
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>🛍 Products</h2>
      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.title} />
            <h4>{p.title}</h4>
            <p>${p.price}</p>
            <button className="btn primary" onClick={() => addItem(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
