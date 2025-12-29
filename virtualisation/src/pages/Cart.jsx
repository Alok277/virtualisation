import { useCart } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cart, addToCart, removeFromCart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <>
      <div className="cart-box">
        <h2>Cart</h2>
        {cart?.length === 0 ? (
          <p className="empty-cart">No items in cart</p>
        ) : (
          <>
            <ul className="cart-list">
              {cart?.map((item) => {
                const imageSrc =
                  Array.isArray(item.images) && item.images.length > 0
                    ? item.images[0]
                    : item.image ||
                      "https://via.placeholder.com/80x80?text=No+Image";

                return (
                  <li className="cart-item" key={item.id}>
                    <img
                      src={imageSrc}
                      alt={item.title}
                      className="cart-item-image"
                    />
                    <div className="cart-item-info">
                      <span className="cart-item-title">{item.title}</span>
                      <span className="cart-item-price">
                        ₹{item.price} × {item.quantity} ={" "}
                        {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <div className="button-container">
                      <button
                        className="btn"
                        onClick={() => removeFromCart(item)}
                        disabled={totalItems === 0}
                      >
                        -
                      </button>
                      {item?.quantity === 0 ? "Add" : item?.quantity}
                      <button className="btn" onClick={() => addToCart(item)}>
                        +
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cart-footer">
              <span>Total items: {totalItems}</span>
              <span>Total price: ₹{totalPrice}</span>
            </div>
            <button className="checkout">Proceed to checkout</button>
          </>
        )}
      </div>
    </>
  );
};
export default Cart;
