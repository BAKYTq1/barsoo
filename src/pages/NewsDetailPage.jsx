import { Link, Navigate, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { getNewsBySlug, newsData } from "../data/newsData";
import styles from "./NewsDetailPage.module.css";

function NewsDetailPage() {
  const { newsSlug } = useParams();
  const newsItem = getNewsBySlug(newsSlug);

  if (!newsItem) {
    return <Navigate to="/news" replace />;
  }

  const morePosts = newsData.filter((item) => item.slug !== newsItem.slug).slice(0, 4);

  return (
    <div className="bg-white">
      <Header />

      <main className={styles.page}>
        <article className={styles.article}>
          <Link to="/news" className={styles.backTop}>
            Новости
          </Link>
          <h1>{newsItem.title}</h1>
          <img className={styles.mainImage} src={newsItem.image} alt={newsItem.title} />
          <p className={styles.lead}>{newsItem.lead}</p>
          {newsItem.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <Link to="/news" className={styles.backBox}>
            <span>‹</span>
            <span>Все новости</span>
          </Link>

          <section className={styles.more}>
            <h2>More posts</h2>
            <div className={styles.moreGrid}>
              {morePosts.map((item) => (
                <Link key={item.slug} to={`/news/${item.slug}`} className={styles.moreCard}>
                  <img src={item.image} alt={item.title} />
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}

export default NewsDetailPage;
