import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("gatherlytics_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [eventDetails, setEventDetails] = useState(() => {
    const savedDetails = localStorage.getItem("gatherlytics_event_details");
    return savedDetails ? JSON.parse(savedDetails) : { budget: "", guests: "", eventName: "" };
  });

  useEffect(() => {
    localStorage.setItem("gatherlytics_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("gatherlytics_event_details", JSON.stringify(eventDetails));
  }, [eventDetails]);

  const addToCart = (vendor) => {
    setCart((prev) => {
      if (prev.find((item) => item.id === vendor.id)) return prev;
      return [...prev, vendor];
    });
  };

  const removeFromCart = (vendorId) => {
    setCart((prev) => prev.filter((item) => item.id !== vendorId));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, eventDetails, setEventDetails }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
