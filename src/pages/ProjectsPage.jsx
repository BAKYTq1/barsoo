import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { projectsData } from "../data/projectsData";
import styles from "./ProjectsPage.module.css";

function ProjectsPage() {
  return (
    <div className="bg-white">
      <Header />

      <main className={styles.page}>
        <section className={styles.grid} aria-label="Проекты BARSO">
          {projectsData.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className={styles.card}>
              <img src={project.image} alt={project.title} />
              <h2>{project.title}</h2>
            </Link>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ProjectsPage;
