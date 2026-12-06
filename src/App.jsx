import { useState } from "react";
import PLANTS from "./data";
import Plants from "./plants/Plants";
import Cart from "./cart/Cart";

export default function App() {
  const [cart, setCart] = useState([]);

  // Add a plant to the cart
  const addToCart = (plant) => {
    setCart((previousCart) => {
      const existingItem = previousCart.find((item) => item.id === plant.id);

      if (existingItem) {
        return previousCart.map((item) => {
          if (item.id === plant.id) {
            return { ...item, quantity: item.quantity + 1 };
          }

          return item;
        });
      } else {
        const newItem = { ...plant, quantity: 1 };
        return [...previousCart, newItem];
      }
    });
  };

  // Remove a plant from the cart
  const removeFromCart = (plant) => {
    setCart((previousCart) =>
      previousCart
        .map((item) => {
          if (item.id === plant.id) {
            return { ...item, quantity: item.quantity - 1 };
          }

          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <>
      <h1>Proper Plants</h1>

      <main>
        <Plants plants={PLANTS} addToCart={addToCart} />

        <Cart
          cart={cart}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
        />
      </main>
    </>
  );
}
