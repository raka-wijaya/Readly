import { useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (book) => {
    setCart((prev) => {
      const exist = prev.find(item => item.id === book.id);

      if (exist) {
        return prev.map(item =>
          item.id === book.id
            ? { ...item, qty: (item.qty ?? 1) + 1 }
            : item
        );
      }

      return [...prev, { ...book, qty: 1, discount_price: book.finalPrice ?? book.discount_price ?? book.price }];
    });
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map(item =>
        item.id === id
          ? { ...item, qty: (item.qty ?? 1) + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, qty: (item.qty ?? 1) - 1 }
            : item
        )
        .filter(item => item.qty > 0)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty
      }}
    >
      {children}
    </CartContext.Provider>
  );
};