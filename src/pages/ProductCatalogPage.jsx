import { Link, NavLink, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { catalogCategories, getCatalogCategory } from "../data/catalogData";
import styles from "./ProductCatalogPage.module.css";

function ProductCatalogPage() {
  const { categorySlug } = useParams();
  const activeCategory = getCatalogCategory(categorySlug);

  return (
    <div className="bg-white">
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className="container-main">
            <h1>{activeCategory.title}</h1>
            <div className={styles.breadcrumbs}>
              <Link to="/">Главная</Link>
              <span>/</span>
              <span>{activeCategory.title}</span>
            </div>
          </div>
        </section>

        <section className="container-main">
          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <h2>Продукция</h2>
              <nav>
                {catalogCategories.slice(0, 9).map((category) => (
                  <NavLink
                    key={category.slug}
                    to={`/products/${category.slug}`}
                    className={({ isActive }) =>
                      `${styles.sidebarLink} ${
                        isActive || (!categorySlug && category.slug === activeCategory.slug) ? styles.activeSidebarLink : ""
                      }`
                    }
                  >
                    {category.title}
                  </NavLink>
                ))}
              </nav>
            </aside>

            <div className={styles.productsGrid}>
              {activeCategory.products.map((product) => (
                <Link to={`/products/${activeCategory.slug}`} key={product.title} className={styles.productCard}>
                  <div
                    className={styles.productImage}
                    style={product.image ? { backgroundImage: `url(${product.image})` } : undefined}
                  >
                    {!product.image && <span>{product.title}</span>}
                  </div>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ProductCatalogPage;
