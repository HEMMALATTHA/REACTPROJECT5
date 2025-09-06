import useCart from "../hooks/useCart";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { cart, removeItem, clearCart } = useCart();
  const { user } = useAuth();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (!user) {
      alert("⚠️ Please login to checkout.");
      return;
    }
    alert(`✅ Order placed successfully, ${user.username}!`);
    clearCart();
  };

  return (
    <div>
      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.title} – ${item.price} × {item.qty}
                <button className="btn" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <h3>Total: ${total.toFixed(2)}</h3>
          <button className="btn primary" onClick={handleCheckout}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
}
