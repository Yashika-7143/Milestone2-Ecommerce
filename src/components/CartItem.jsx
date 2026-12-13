
function CartItem({ item, deleteFromCart, updateQuantity }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />

      <div>
        <h3>{item.title}</h3>
        <p>Price: ₹{item.price}</p>

        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
        >
          -
        </button>

        <span> {item.quantity} </span>

        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
        >
          +
        </button>

        <p>Subtotal: ₹{(item.price * item.quantity).toFixed(2)}</p>

        <button onClick={() => deleteFromCart(item.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
