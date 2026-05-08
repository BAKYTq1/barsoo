import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import AnimatedCounters from "../components/AnimatedCounters";
import ClientsTicker from "../components/ClientsTicker";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ProjectsCarousel from "../components/ProjectsCarousel";
import SectionTitle from "../components/SectionTitle";
import { clients, counters, projects, quickActions, topBar } from "../data/content";
import { newsData } from "../data/newsData";

function HomePage({ products }) {
  const heroSlides = [
    {
      title: "ОПАЛУБКА BARSO",
      subtitle: "Поставка, аренда и ремонт под ключ",
      button: "Смотреть продукцию",
      to: "/products",
      videoId: "_jR_jbxasz8",
      poster: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80"
    },
    {
      title: "ПРОФЕССИОНАЛЬНЫЙ СЕРВИС",
      subtitle: "Инженерное сопровождение ваших объектов",
      button: "Связаться с нами",
      to: "/#contacts",
      videoId: "cN_QlycrRnE",
      poster: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80"
    }
  ];

  return (
    <div id="top" className="bg-white">
      <Header />

      <section className="relative overflow-hidden">
        <Swiper modules={[Navigation]} navigation loop>
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.title}>
              <div className="relative min-h-[76vh] overflow-hidden">
                <img src={slide.poster} alt={slide.title} className="absolute inset-0 h-full w-full object-cover" />
                <iframe
                  className="absolute inset-0 h-full w-full object-cover"
                  src={`https://www.youtube.com/embed/${slide.videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${slide.videoId}&playsinline=1`}
                  title={slide.title}
                  allow="autoplay; encrypted-media"
                />
                <div className="absolute inset-0 bg-navy-900/72" />

                <div className="container-main relative z-10 flex min-h-[76vh] items-center py-16 text-white">
                  <div className="flex h-[320px] w-[320px] flex-col items-center justify-center rounded-[50%] bg-[#0b2975c5] p-8 text-center shadow-2xl md:h-[460px] md:w-[460px] md:p-12">
                    <p className="text-xs uppercase tracking-[0.2em]">BARSO.KG</p>
                    <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">{slide.title}</h1>
                    <p className="mt-4 text-sm text-white md:text-lg">{slide.subtitle}</p>
                    <Link
                      to={slide.to}
                      className="mt-7 inline-block rounded-full border border-white px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-brand-500 md:px-10 md:py-3 md:text-base"
                    >
                      {slide.button}
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="pt-6 pb-12">
        <div className="container-main grid gap-4 md:grid-cols-4">
          {quickActions.map((item) => (
            <article key={item.title} className="rounded-lg bg-white p-5 shadow-md">
              <h3 className="text-xl font-bold text-brand-900">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="products" className="container-main py-16">
        <SectionTitle title="Продукция" subtitle="Каталог оборудования с актуальными ценами." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((product) => (
            <article key={product.id} className="overflow-hidden rounded-xl bg-white shadow-md">
              <img src={product.image} alt={product.name} className="h-52 w-full object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-brand-900">{product.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{product.description}</p>
                <p className="mt-4 text-xl font-bold text-brand-700">{product.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AnimatedCounters items={counters} />

      <section id="projects" className="container-main py-16">
        <SectionTitle title="Проекты" subtitle="Реализованные объекты и кейсы компании." />
        <ProjectsCarousel items={projects} />
      </section>

      <section id="about" className="bg-brand-50 py-16">
        <div className="container-main grid items-center gap-10 lg:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?auto=format&fit=crop&w=1200&q=80"
            alt="О компании"
            className="h-[320px] w-full rounded-xl object-cover shadow-md"
          />
          <div>
            <SectionTitle title="О нас" subtitle="Barso.kg — поставщик профессиональных систем опалубки в Кыргызстане." />
            <p className="text-gray-700">
              Мы работаем с жилыми и коммерческими объектами, обеспечивая точные инженерные решения, быстрые поставки и
              сервисную поддержку на всех этапах проекта.
            </p>
            <a href="#contacts" className="mt-6 inline-block rounded bg-brand-500 px-6 py-3 font-semibold text-white hover:opacity-90">
              Связаться с нами
            </a>
          </div>
        </div>
      </section>

      <section id="repair" className="container-main py-16">
        <SectionTitle title="Ремонт" subtitle="Сервисный центр по восстановлению и обслуживанию опалубки." />
        <div className="rounded-xl bg-white p-8 shadow-sm">
          <p className="text-gray-700">
            Выполняем диагностику, замену комплектующих, очистку и восстановление геометрии элементов. Это продлевает
            срок службы оборудования и снижает затраты проекта.
          </p>
        </div>
      </section>

      <section id="clients" className="container-main py-16">
        <SectionTitle title="Заказчики" subtitle="Нам доверяют лидеры строительной отрасли." />
        <ClientsTicker clients={clients} />
      </section>

      <section id="news" className="bg-brand-50 py-16">
        <div className="container-main">
          <SectionTitle title="Новости" subtitle="Последние обновления компании." />
          <div className="grid gap-6 md:grid-cols-3">
            {newsData.slice(0, 3).map((item) => (
              <Link key={item.slug} to={`/news/${item.slug}`} className="block rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <p className="text-sm font-semibold text-brand-700">{item.date}</p>
                <h3 className="mt-2 text-lg font-semibold text-brand-900">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contacts" className="container-main py-16">
        <SectionTitle title="Контакты" subtitle="Оставьте заявку, и мы свяжемся с вами." />
        <div className="grid gap-8 lg:grid-cols-2">
          <form className="space-y-4 rounded-xl bg-white p-6 shadow-sm">
            <input type="text" placeholder="Имя" className="w-full rounded bg-gray-100 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500" />
            <input type="email" placeholder="Email" className="w-full rounded bg-gray-100 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500" />
            <input type="tel" placeholder="Телефон" className="w-full rounded bg-gray-100 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500" />
            <textarea rows="5" placeholder="Сообщение" className="w-full rounded bg-gray-100 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500" />
            <button type="button" className="rounded bg-brand-500 px-6 py-3 font-semibold text-white hover:opacity-90">
              Отправить
            </button>
          </form>
          <div className="space-y-4">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-600">Телефон</p>
              <p className="text-lg font-semibold text-brand-900">{topBar.phone}</p>
              <p className="mt-3 text-sm text-gray-600">Email</p>
              <p className="text-lg font-semibold text-brand-900">{topBar.email}</p>
            </div>
            <div className="flex h-64 items-center justify-center rounded-xl bg-brand-50 text-brand-700 shadow-sm">Map Placeholder</div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default HomePage;
