import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="emoji">
        {product.image}
      </div>

      <h3>{product.name}</h3>

      <p>
        ₹{product.price}
      </p>

      <Link
        to="/orders"
        state={{ product }}
      >
        <button>
          Order Now
        </button>
      </Link>
    </div>
  );
}

export default ProductCard;