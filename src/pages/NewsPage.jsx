import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { newsData } from "../data/newsData";
import styles from "./NewsPage.module.css";

function NewsPage() {
  return (
    <div className="bg-white">
      <Header />

      <main className={styles.page}>
        <div className={styles.inner}>
          <h1>Новости</h1>
          <div className={styles.breadcrumbs}>
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Новости</span>
          </div>

          <section className={styles.list} aria-label="Новости">
            {newsData.map((item) => (
              <article key={item.slug} className={styles.item}>
                <Link to={`/news/${item.slug}`} className={styles.imageLink}>
                  <img src={item.image} alt={item.title} />
                </Link>
                <div className={styles.itemBody}>
                  <Link to={`/news/${item.slug}`} className={styles.titleLink}>
                    {item.title}
                  </Link>
                  <time dateTime={item.date.split(".").reverse().join("-")}>{item.date}</time>
                  <p>{item.lead}</p>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NewsPage;
