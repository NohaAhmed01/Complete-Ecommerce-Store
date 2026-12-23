import styles from './SearchBar.module.css'
import { useProducts } from '../../contexts/ProductsContext';
function SearchBar() {
    const { search, handleSearchPagination } = useProducts();
    return (
        <div className={styles.searchBarContainer}>
            <input className={styles.searchBar} type="text" placeholder="Search" value={search} onChange={(e) => handleSearchPagination(e.target.value)}/>
        </div>
    )
}

export default SearchBar
