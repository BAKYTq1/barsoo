export const topBar = {
  address: "г. Бишкек, ул. Жибек Жолу, 100",
  phone: "+996 700 12 34 56",
  email: "info@barso.kg"
};

export const navItems = [
  { label: "Продукция", to: "/products", type: "mega" },
  { label: "Услуги", to: "/services" },
  { label: "Ремонт", to: "/#repair" },
  { label: "Заказчики", to: "/#clients" },
  { label: "Проекты", to: "/#projects" },
  { label: "Новости", to: "/#news" },
  { label: "Контакты", to: "/#contacts" }
];

export const productMegaMenu = [
  { title: "Стеновая опалубка", links: ["Мелкощитовая", "Крупнощитовая", "Щиты с замками"] },
  { title: "Опалубка перекрытий", links: ["Телескопические стойки", "Балка H20", "Треноги и унивилки"] },
  { title: "Комплектующие", links: ["Замки", "Стяжные винты", "Гайки и шайбы"] }
];

export const quickActions = [
  { title: "Купить", text: "Прямая поставка нового оборудования" },
  { title: "Аренда", text: "Гибкие условия для вашего объекта" },
  { title: "Выкуп", text: "Оценка и выкуп б/у систем" },
  { title: "ГОСТ", text: "Сертификаты и соответствие нормам" }
];

export const services = [
  { title: "Аренда опалубки", text: "Комплектация и доставка под задачи проекта." },
  { title: "Проектирование", text: "Инженерные расчеты и схемы монтажа." },
  { title: "Ремонт и сервис", text: "Восстановление и обслуживание оборудования." }
];

export const counters = [
  { value: 100, suffix: "+", label: "проектов" },
  { value: 18, suffix: "", label: "год опыта" },
  { value: 100, suffix: "%", label: "контроль качества" }
];

export const projects = [
  {
    title: "ЖК Green City",
    text: "Полный цикл поставки и сопровождения опалубки.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "БЦ Orion Plaza",
    text: "Технические решения для монолитного каркаса.",
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "ТЦ Barakat Mall",
    text: "Аренда и сервис для масштабного объекта.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
  }
];

export const clients = ["BI Group", "Elite House", "KG Build", "City Stroy", "N Group", "MegaDom", "Asia Build", "Skyline"];

export const news = [
  { title: "Новые поставки H20", date: "12.04.2026" },
  { title: "Открыт сервисный цех", date: "28.03.2026" },
  { title: "Партнерство с BI Group", date: "10.03.2026" }
];
