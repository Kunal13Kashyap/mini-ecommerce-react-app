import CartItem from "./CartItem";

function Cart({ cart, onIncrease, onDecrease, onRemove }) {
  const items = Object.values(cart);

  if (items.length === 0) {
    return <p>Cart is empty</p>;
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );

  return (
    <div style={{ border: "1px solid #ccc", padding: "12px" }}>
      <h2>Cart</h2>

      {items.map((item) => (
        <CartItem
          key={item.product.id}
          item={item}
          onIncrease={() => onIncrease(item.product)}
          onDecrease={() => onDecrease(item.product)}
          onRemove={() => onRemove(item.product.id)}
        />
      ))}

      <h3>Total Items: {totalItems}</h3>
      <h3>Total Price: ₹ {totalPrice.toFixed(2)}</h3>
    </div>
  );
}

export default Cart;
