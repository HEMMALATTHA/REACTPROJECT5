import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Login from "./components/Login";
import "./App.css";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="container">
          <h1>🛒 E-Commerce Shop</h1>
          <Login />
          <ProductList />
          <Cart />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
