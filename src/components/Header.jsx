import { useState } from "react";
import { Link } from "react-router-dom";
import { navItems, topBar } from "../data/content";
import ProductMegaDropdown from "./ProductMegaDropdown";

const logoUrl = "https://barso.kg/wp-content/uploads/2025/03/logo-BARSO-%D0%B1%D0%B5%D0%B7-%D1%84%D0%BE%D0%BD%D0%B0.png";

const navLabels = {
  "/products": "ПРОДУКЦИЯ",
  "/services": "УСЛУГИ",
  "/#repair": "РЕМОНТ ОПАЛУБКИ",
  "/#clients": "ЗАКАЗЧИКИ",
  "/#projects": "ПРОЕКТЫ",
  "/#news": "НОВОСТИ",
  "/#contacts": "КОНТАКТЫ"
};

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy-700">
      <div className="bg-white py-2 text-xs text-[#0B2975]">
        <div className="container-main flex flex-col justify-between gap-2 sm:flex-row">
          <span>{topBar.address}</span>
          <span>
            {topBar.phone} · {topBar.email}
          </span>
        </div>
      </div>

      <div className="bg-[#0B2975] py-2 text-white">
        <div className="container-main flex items-center justify-between">
          <Link to="/" className="inline-flex items-center">
            <img src={logoUrl} alt="Barso logo" className="h-11 w-auto md:h-16" />
          </Link>
          <div className="hidden text-right md:block">
            <p className="text-sm text-white">Телефон</p>
            <p className="text-xl font-semibold text-white">{topBar.phone}</p>
            <p className="text-sm text-white">{topBar.email}</p>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm">
        <div className="container-main flex h-14 items-center justify-between bg-white">
          <Link to="/" className="inline-flex items-center md:hidden">
            <img src={logoUrl} alt="Barso logo" className="h-10 w-auto" />
          </Link>
          <nav className="hidden h-full w-full items-center gap-8 bg-white text-[15px] font-semibold text-[#0B2975] md:flex">
            {navItems.map((item) =>
              item.type === "mega" ? (
                <div key={item.label} className="catalog-menu-trigger group h-full">
                  <Link to={item.to} className="flex h-full items-center border-b-2 border-transparent transition hover:border-brand-500">
                    {navLabels[item.to] || item.label}
                  </Link>
                  <ProductMegaDropdown />
                </div>
              ) : (
                <Link key={item.label} to={item.to} className="flex h-full items-center border-b-2 border-transparent transition hover:border-brand-500">
                  {navLabels[item.to] || item.label}
                </Link>
              )
            )}
          </nav>

          <button type="button" className="rounded bg-brand-700 px-3 py-2 text-sm text-white md:hidden" onClick={() => setOpen((prev) => !prev)}>
            МЕНЮ
          </button>
        </div>
      </div>

      {open && (
        <nav className="container-main flex flex-col gap-3 bg-navy-700 py-4 text-white md:hidden">
          {navItems.map((item) => (
            <Link key={item.label} to={item.to} className="text-sm" onClick={() => setOpen(false)}>
              {navLabels[item.to] || item.label}
            </Link>
          ))}
          <Link to="/admin" className="w-fit rounded bg-brand-500 px-3 py-2 text-sm text-white">
            Admin
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
