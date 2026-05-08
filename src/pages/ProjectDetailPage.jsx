import { Link, Navigate, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { getProjectBySlug, projectsData } from "../data/projectsData";
import styles from "./ProjectDetailPage.module.css";

function ProjectDetailPage() {
  const { projectSlug } = useParams();
  const project = getProjectBySlug(projectSlug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const relatedProjects = projectsData.filter((item) => item.slug !== project.slug).slice(0, 4);
  const galleryImages = project.gallery.slice(0, 4);

  return (
    <div className="bg-white">
      <Header />

      <main className={styles.page}>
        <section className={styles.hero} style={{ backgroundImage: `url(${project.heroImage})` }}>
          <div className={styles.heroOverlay} />
          <div className={styles.heroInner}>
            <h1>{project.title}</h1>
            <p>{project.location}</p>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.wideGallery} style={{ "--gallery-count": galleryImages.length }}>
            {galleryImages.map((image) => (
              <img key={image} src={image} alt={project.title} />
            ))}
          </div>

          <div className={styles.detailGrid}>
            <article className={styles.textBlock}>
              <Link to="/projects" className={styles.backLink}>
                Все проекты
              </Link>
              <h2>{project.title}</h2>
              {project.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>

            <aside className={styles.mediaBlock}>
              <img className={styles.mainImage} src={project.image} alt={project.title} />
              <div className={styles.thumbs}>
                {relatedProjects.map((item) => (
                  <Link key={item.slug} to={`/projects/${item.slug}`} aria-label={item.title}>
                    <img src={item.image} alt={item.title} />
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ProjectDetailPage;
