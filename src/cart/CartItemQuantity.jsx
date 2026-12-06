export default function CartItemQuantity({ item, addToCart, removeFromCart }) {
  return (
    <div className="cart-item-quantity">
      <button
        onClick={() => removeFromCart(item)}
        aria-label={`Remove one ${item.name}`}
      >
        -
      </button>

      <span>{item.quantity}</span>

      <button
        onClick={() => addToCart(item)}
        aria-label={`Add one ${item.name}`}
      >
        +
      </button>
    </div>
  );
}
