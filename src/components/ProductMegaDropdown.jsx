import { Link } from "react-router-dom";
import { catalogMegaColumns } from "../data/catalogData";
import styles from "./ProductMegaDropdown.module.css";

function ProductMegaDropdown() {
  return (
    <div className={styles.dropdown}>
      <div className={styles.inner}>
        {catalogMegaColumns.map((column, index) => (
          <div key={index} className={styles.column}>
            {column.map((category) => (
              <Link key={category.slug} to={`/products/${category.slug}`} className={styles.link}>
                {category.title}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductMegaDropdown;
