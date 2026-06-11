import CartCard from "./Cart-Item";

export default function CartList({ cart, setCart, addToCart }) {
  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>your cart is empty</p>
      ) : (
        <ul className="list">
          {cart.map((item) => (
            <CartCard key={item.id} item={item} addToCart={addToCart} />
          ))}
        </ul>
      )}
    </div>
  );
}
