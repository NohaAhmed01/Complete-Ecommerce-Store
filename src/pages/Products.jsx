import styles from "./Products.module.css";
import { useProducts } from "../contexts/ProductsContext";
import { useCart } from "../contexts/CartContext";

import ProductItem from "../components/ProductItem/ProductItem";
import Pagination from "../components/Pagination/Pagination";
import Filter from "../components/Filter/Filter";
import Button from "../components/Button/Button";
import Loader from "../components/Loader/Loader";
import SearchBar from "../components/SearchBar/SearchBar";


function Products() {
  const { isLoading, paginatedProducts } = useProducts();
  const { addToCart, checkItemInCart, ItemCount, canIncrease } = useCart();

  function handleAddToCart(event, item) {
    event.preventDefault();
    event.stopPropagation();

    if (!canIncrease(item)) return;

    addToCart(item);
  }

  if (isLoading) return <Loader />;
  else
    return (
      <div className={styles.productPageLayout}>
        <Filter />

        <div className={styles.main}>
        <SearchBar />
          <div className={styles.gridLayout}>
            {paginatedProducts.map((item) => {
              const inCart = Boolean(checkItemInCart(item));
              const quantity = ItemCount(item);
              const unavailable = !canIncrease(item);

              return (
                <ProductItem item={item} key={item.id}>
                  {inCart ? (
                    <p className={styles.inCart}>
                      In Cart · {quantity}
                    </p>
                  ) : (
                    <Button
                      type="addToCart"
                      disabled={unavailable}
                      onClick={(event) => handleAddToCart(event, item)}
                    >
                      {unavailable ? "Out of Stock" : "Add To Cart"}
                    </Button>
                  )}
                </ProductItem>
              );
            })}
          </div>
          
          <Pagination />
        </div>
      </div>
    );
}

export default Products;
