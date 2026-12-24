import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import Button from "../components/Button/Button";
import CartIcon from "../components/CartIcon/CartIcon";
import styles from "./Cart.module.css";

function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}

function Cart() {
  const { cart, updateQuantity, removeFromCart, canIncrease,getDiscountedPrice, totalPrice, totalQuantity } =
    useCart();

  const itemLabel = totalQuantity === 1 ? "item" : "items";

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Shopping Cart</h1>
        <p className={styles.count}>
          {totalQuantity} {itemLabel}
        </p>
      </header>

      {cart.length === 0 ? (
        <div className={styles.empty}>
          <CartIcon />
          <p className={styles.emptyTitle}>Your cart is empty</p>
          <p className={styles.emptyHint}>
            Browse the shop and add something you like.
          </p>
          <Link to="/products?page=1" className={styles.continue}>
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <ul className={styles.items}>
            {cart.map((item) => {
              const title = item.title || "Untitled product";
              const image = item.thumbnail || item.images?.[0];
              const lineTotal = (Number(getDiscountedPrice(item)) || 0) * (item.quantity || 0);
              const atStockLimit = !canIncrease(item);

              return (
                <li key={item.id} className={styles.item}>
                  {image ? (
                    <img className={styles.thumb} src={image} alt="" />
                  ) : (
                    <div className={styles.thumb} />
                  )}

                  <div className={styles.itemInfo}>
                    <h2 className={styles.itemTitle}>
                      <Link to={`/products/${item.id}`}>{title}</Link>
                    </h2>
                    <p className={styles.unitPrice}>{formatPrice(getDiscountedPrice(item))}</p>
                  </div>

                  <div className={styles.itemActions}>
                    <div className={styles.quantity}>
                      <Button
                        type="quantity"
                        aria-label={`Decrease quantity of ${title}`}
                        onClick={() => updateQuantity(item, "-")}
                      >
                        -
                      </Button>
                      <span className={styles.quantityValue}>{item.quantity}</span>
                      <Button
                        type="quantity"
                        aria-label={`Increase quantity of ${title}`}
                        disabled={atStockLimit}
                        title={atStockLimit ? "Reached available stock" : "Increase quantity"}
                        onClick={() => updateQuantity(item, "+")}
                      >
                        +
                      </Button>
                    </div>

                    <p className={styles.lineTotal}>
                      <span className={styles.lineLabel}>Subtotal</span>
                      {formatPrice(lineTotal)}
                    </p>

                    <button
                      type="button"
                      className={styles.remove}
                      aria-label={`Remove ${title} from cart`}
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className={styles.summary} aria-label="Order summary">
            <h2>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Items</span>
              <span>{totalQuantity}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <Button type="cta">Checkout</Button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;
