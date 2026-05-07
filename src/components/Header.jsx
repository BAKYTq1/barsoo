import { useState } from "react";
import { Link } from "react-router-dom";
import { navItems, productMegaMenu, topBar } from "../data/content";

const logoUrl = "https://barso.kg/wp-content/uploads/2025/03/logo-BARSO-%D0%B1%D0%B5%D0%B7-%D1%84%D0%BE%D0%BD%D0%B0.png";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy-700">
      <div className="bg-white py-2 text-xs text-#0B2975">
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

      <div className="bg-navy-700 shadow-sm  bg-white">
        <div className="container-main bg-white flex h-14 items-center justify-between">
          <Link to="/" className="inline-flex items-center md:hidden">
            <img src={logoUrl} alt="Barso logo" className="h-10 w-auto" />
          </Link>
          <nav className="hidden w-full h-full items-center gap-8 text-[15px] bg-white font-semibold text-#0B2975 md:flex">
            {navItems.map((item) =>
              item.type === "mega" ? (
                <div key={item.label} className="group relative h-full">
                  <Link to={item.to} className="flex h-full items-center border-b-2 border-transparent transition hover:border-brand-500">
                    {item.label}
                  </Link>
                  <div className="invisible absolute left-0 top-full z-50 w-[660px] bg-white p-6 opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="grid grid-cols-3 gap-6">
                      {productMegaMenu.map((column) => (
                        <div key={column.title}>
                          <p className="mb-3 text-sm font-bold uppercase text-brand-900">{column.title}</p>
                          <div className="space-y-2 text-sm text-gray- ">
                            {column.links.map((link) => (
                              <p key={link} className="hover:text-brand-700">
                                {link}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.label} to={item.to} className="flex h-full items-center border-b-2 border-transparent transition hover:border-brand-500">
                  {item.label}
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
              {item.label}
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
