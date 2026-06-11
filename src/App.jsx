import { PLANTS } from "./data";
import { useState } from "react";
import PlantList from "./Plants/Plant-List";
import CartCard from "./Cart/Cart-Item";
import CartList from "./Cart/Cart-List";
//import addToCart from "./Cart/Cart-Math";

export default function App() {
  const [plants] = useState(PLANTS);
  const [cart, setCart] = useState([]);
  //
  //
  function addToCart(plant) {
    const itemExists = cart.find((item) => item.id === plant.id);

    if (itemExists) {
      return previousCart.map((item) => {
        return item.id === plant.id
          ? { ...item, quantity: item.quantity + 1 }
          : item;
      });
    }
    const cartItem = {
      ...plant,
      quantity: 1,
    };
    setCart((previousCart) => [...previousCart, cartItem]);
  }
  //
  //
  console.log("cartItem", cart);
  return (
    <>
      <h1>Proper Plants</h1>
      <div className="body">
        <PlantList plants={PLANTS} addToCart={addToCart} />
        <CartCard />
        cart length {cart.length}
        <CartList />
      </div>
    </>
  );
}
