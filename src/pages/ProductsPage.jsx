import Footer from "../components/Footer";
import Header from "../components/Header";
import SectionTitle from "../components/SectionTitle";

function ProductsPage({ products }) {
  return (
    <div className="bg-white">
      <Header />
      <section className="bg-brand-50 py-16">
        <div className="container-main">
          <SectionTitle title="Каталог продукции" subtitle="Опалубочные системы и комплектующие для монолитного строительства." />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-xl bg-white shadow-md">
                <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-brand-900">{product.name}</h3>
                  <p className="mt-2 text-sm text-gray-600">{product.description}</p>
                  <p className="mt-4 text-xl font-bold text-brand-700">{product.price}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default ProductsPage;
