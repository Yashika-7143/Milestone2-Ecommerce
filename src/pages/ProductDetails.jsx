
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetails({ addToCart }) {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load product details.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>Loading product...</h2>;
  if (error) return <h2>{error}</h2>;
  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div>
        <h2>{product.title}</h2>
        <h3>Price: ₹{product.price}</h3>
        <p>Category: {product.category}</p>
        <p>Rating: {product.rating?.rate} / 5</p>
        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <br />
        <br />

        <Link to="/">Back to Products</Link>
      </div>
    </div>
  );
}

export default ProductDetails;
