import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Headers.css";
import { FaUser } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Headers = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const cartCount = cart?.reduce((acc, val) => {
    return acc + val.quantity;
  }, 0);

  const initials = (fullName) => {
    if (!fullName) return " ";

    let arr = fullName?.trim().split(" ");
    if (arr.length > 1) {
      return arr
        .map((el) => el[0])
        .join("")
        .toUpperCase();
    }

    return arr[0].slice(0, 2).toUpperCase();
  };
  return (
    <div className="header-content">
      <ul className="header-list">
        <li onClick={() => navigate("/")}>Products</li>
        <li onClick={() => navigate("/add-product")}>Add Product</li>
      </ul>
      <div className="header-right-block">
        <div className="cart-section" onClick={() => navigate("/cart")}>
          Cart
          <span>{cartCount && cartCount}</span>
        </div>
        {user ? (
          <div className="header-profile" onClick={logout}>
            {initials(user.fullName)}
            <span className="logout-text">Logout</span>
          </div>
        ) : (
          <FaUser
            className="header-profile"
            onClick={() => navigate("/login")}
          />
        )}
      </div>
    </div>
  );
};
export default Headers;
