import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Headers.css";

const Headers = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const cartCount = cart?.reduce((acc, val) => {
    return acc + val.quantity;
  }, 0);
  return (
    <div className="header-content">
      <ul className="header-list">
        <li>Products</li>
        <li>Profile</li>
        <li onClick={() => navigate("/add-product")}>Add Product</li>
      </ul>
      <div className="cart-section" onClick={() => navigate("/cart")}>
        Cart
        <span>{cartCount && cartCount}</span>
      </div>
    </div>
  );
};
export default Headers;
