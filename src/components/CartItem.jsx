function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const { product, quantity } = item;

  return (
    <div style={{ borderBottom: "1px solid #ddd", padding: "8px 0" }}>
      <p>{product.title}</p>
      <p>₹ {product.price}</p>
      <p>Quantity: {quantity}</p>

      <button onClick={onDecrease}>-</button>
      <button onClick={onIncrease}>+</button>
      <button onClick={onRemove}>Remove</button>
    </div>
  );
}

export default CartItem;
