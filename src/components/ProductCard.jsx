
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p>Price: ₹{product.price}</p>

      <p>Rating: {product.rating?.rate || "N/A"}</p>

      <Link to={`/product/${product.id}`}>
        View Details
      </Link>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
