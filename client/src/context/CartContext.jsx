// import React, { createContext, useContext, useState } from "react";
 
// const CartContext = createContext();
 
// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);
 
//   const addToCart = (item) => {
//     setCartItems((prevItems) => {
//       const existingItem = prevItems.find((i) => i.idMeal === item.idMeal);
 
//       if (existingItem) {
       
//         return prevItems.map((i) =>
//           i.idMeal === item.idMeal
//             ? { ...i, quantity: i.quantity + item.quantity }
//             : i
//         );
//       }
 
//       // ✅ If new item, add with quantity
//       return [...prevItems, { ...item }];
//     });
//   };
 
//   const removeFromCart = (idMeal) => {
//     setCartItems((prevItems) =>
//       prevItems.filter((item) => item.idMeal !== idMeal)
//     );
//   };
 
//   const clearCart = () => setCartItems([]);
 
//   const totalAmount = cartItems.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );
 
//   return (
//     <CartContext.Provider
//       value={{ cartItems, addToCart, removeFromCart, clearCart, totalAmount }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };
 
// export const useCart = () => useContext(CartContext);
 

// new one 

// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.idMeal === item.idMeal);

      if (existingItem) {
        // ✅ If item exists, just increase quantity
        return prevItems.map((i) =>
          i.idMeal === item.idMeal
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }

      // ✅ If new item, add as is
      return [...prevItems, { ...item }];
    });
  };

  const removeFromCart = (idMeal) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.idMeal !== idMeal)
    );
  };

  const clearCart = () => setCartItems([]);

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + (item.price || 0) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, totalAmount }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

