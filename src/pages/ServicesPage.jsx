import Footer from "../components/Footer";
import Header from "../components/Header";
import SectionTitle from "../components/SectionTitle";
import { services } from "../data/content";

function ServicesPage() {
  return (
    <div className="bg-white">
      <Header />
      <section className="py-16">
        <div className="container-main">
          <SectionTitle title="Услуги" subtitle="Комплексное сопровождение строительных объектов от поставки до сервиса." />
          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="rounded-xl bg-brand-50 p-8 shadow-sm">
                <h3 className="text-2xl font-semibold text-brand-900">{service.title}</h3>
                <p className="mt-3 text-gray-700">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default ServicesPage;
