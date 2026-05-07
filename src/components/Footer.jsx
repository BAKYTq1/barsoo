import { Link } from "react-router-dom";
import { topBar } from "../data/content";

const logoUrl = "https://barso.kg/wp-content/uploads/2025/03/logo-BARSO-%D0%B1%D0%B5%D0%B7-%D1%84%D0%BE%D0%BD%D0%B0.png";

function Footer() {
  return (
    <footer className="bg-[#0B2975] py-12 text-white">
      <div className="container-main grid gap-8 md:grid-cols-4">
        <div>
          <img src={logoUrl} alt="Barso logo" className="h-12 w-auto" />
          <p className="mt-3 text-sm text-white">Опалубочные решения для профессионального строительства.</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase text-white">Услуги</p>
          <div className="space-y-2 text-sm text-white">
            <p>Аренда опалубки</p>
            <p>Инженерное сопровождение</p>
            <p>Ремонт и сервис</p>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase text-white">Продукция</p>
          <div className="space-y-2 text-sm">
            <Link to="/products" className="block text-white hover:text-brand-100">
              Стеновая опалубка
            </Link>
            <Link to="/products" className="block text-white hover:text-brand-100">
              Опалубка перекрытий
            </Link>
            <Link to="/products" className="block text-white hover:text-brand-100">
              Комплектующие
            </Link>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase text-white">Контакты</p>
          <p className="text-sm text-white">{topBar.phone}</p>
          <p className="text-sm text-white">{topBar.email}</p>
          <p className="mt-2 text-sm text-white">{topBar.address}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
