
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

function Cart({ cart, deleteFromCart, updateQuantity }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div>
          <h2>Your Cart is Empty</h2>
          <Link to="/">Continue Shopping</Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              deleteFromCart={deleteFromCart}
              updateQuantity={updateQuantity}
            />
          ))}

          <h2>Total Amount: ₹{total.toFixed(2)}</h2>

          <Link to="/">Continue Shopping</Link>
        </>
      )}
    </div>
  );
}

export default Cart;
