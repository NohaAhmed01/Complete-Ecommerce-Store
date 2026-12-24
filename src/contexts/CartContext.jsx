import { createContext, useContext, useState, useEffect } from "react";
const Context = createContext();

function stockLimit(product) {
  if (!product || typeof product.stock !== "number") return null;
  return product.stock;
}

function isUnavailable(product) {
  if (!product) return true;
  return product.availabilityStatus === "Out of Stock" || product.stock === 0;
}

function readSavedCart() {
  try {
    const savedCart = localStorage.getItem("cart");
    const parsed = savedCart ? JSON.parse(savedCart) : [];
    return parsed;
  } catch {
    return [];
  }
}

function CartContext({ children }) {
  const [cart, setCart] = useState(readSavedCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((prevCart) => {
      if (!product || isUnavailable(product)) return prevCart;

      const existingProduct = prevCart.find((item) => item.id === product.id);
      const limit = stockLimit(product);

      if (existingProduct) {
        if (limit !== null && existingProduct.quantity >= limit)
          return prevCart;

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
    setCart((prevCart) => {
      if (!product) return prevCart;

      return prevCart
        .map((item) => {
          //skip the un updated items
          if (item.id !== product.id) return item;

          if (update === "+") {
            const limit = stockLimit(product);
            if (
              isUnavailable(product) &&
              limit !== null &&
              item.quantity >= limit
            )
              return item;

            return { ...item, quantity: item.quantity + 1 };
          }

          return { ...item, quantity: item.quantity - 1 };
        })
        .filter((item) => item.quantity > 0);
    });
  }

  function checkItemInCart(product) {
    if (!product) return false;

    return cart.find((item) => item.id === product.id);
  }
  function ItemCount(product) {
    if (!product) return 0;

    return cart.find((item) => item?.id === product.id)?.quantity ?? 0;
  }
  function getDiscountedPrice(item) {
    const hasDiscount = item.discountPercentage > 0;
    const discountedPrice = hasDiscount
      ? item.price - (item.price * item.discountPercentage) / 100
      : item.price;

    return discountedPrice;
  }
  const totalPrice = cart
    .reduce(
      (total, item) => total + getDiscountedPrice(item) * item.quantity,
      0,
    )
    .toFixed(2);

  const totalQuantity = cart.reduce(
    (total, item) => total + (item.quantity || 0),
    0,
  );

  function canIncrease(product) {
    if (!product || isUnavailable(product)) return false;

    const quantity = cart.find((item) => item.id === product.id)?.quantity ?? 0;
    const limit = stockLimit(product);

    if (limit === null) return true;
    return quantity < limit;
  }

  return (
    <Context.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        checkItemInCart,
        ItemCount,
        canIncrease,
        isUnavailable,
        getDiscountedPrice,
        totalPrice,
        totalQuantity,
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
