function ProductCard({ product, onAddToCart }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "12px" }}>
      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.stock > 0 ? "In Stock" : "Out of Stock"}</p>

      <button
        disabled={product.stock === 0}
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;