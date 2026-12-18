import { createContext, useContext, useState, useEffect } from "react";
const Context = createContext();

function CartContext({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  function updateQuantity(product, update) {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          //skip the un updated items
          if (item.id !== product.id) return item;

          const newQuantity =
            update === "+" ? item.quantity + 1 : item.quantity - 1;

          return { ...item, quantity: newQuantity };
        })
        .filter((item) => item.quantity > 0),
    );
  }

  function checkItemInCart(product) {
    if (!product) return false;

    return cart.find((item) => item.id === product.id);
  }
  function ItemCount(product) {
    if (!product) return 0;

    return cart.find((item) => item?.id === product.id)?.quantity ?? 0;
  }

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  ).toFixed(2);
  
  return (
    <Context.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        checkItemInCart,
        ItemCount,
        totalPrice
      }}
    >
      {children}
    </Context.Provider>
  );
}

function useCart() {
  const cart = useContext(Context);
  return cart;
}

export { CartContext, useCart };
