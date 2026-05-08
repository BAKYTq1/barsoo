const sberCityPhotos = [
  "https://gamma-formwork.com/wp-content/uploads/2024/10/%D0%9A%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B8-%D0%B4%D0%BB%D1%8F-%D1%81%D0%B0%D0%B9%D1%82%D0%B0-opalubka--860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/10/%D0%9A%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B8-%D0%B4%D0%BB%D1%8F-860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/10/%D0%9A%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B8-%D0%B4%D0%BB%D1%8F-%D1%81%D0%B0%D0%B9-860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/10/%D0%9A%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B8-%D0%B4%D0%BB%D1%8F-%D1%81%D0%B0%D0%B9%D1%82%D0%B0-opalubk-860x575.png"
];

const arenaTowersPhotos = [
  "https://gamma-formwork.com/wp-content/uploads/2024/09/%D0%9A%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B8-%D0%B4%D0%BB%D1%8F-%D1%81%D0%B0%D0%B9%D1%82%D0%B0-opalubka-gamma-1-860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/09/3-1-860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/09/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA-%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0-2024-09-06-123430-1-860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/09/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA-%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0-2024-09-06-123843-1-860x575.png"
];

const sberTechPhotos = [
  "https://www.zaha-hadid.com/wp-content/uploads/2019/12/01_zha_sberbank_render_by_anima_lowres.jpg",
  "https://www.zaha-hadid.com/wp-content/uploads/2019/12/02_zha_sberbank_render_by_va_lowres.jpg",
  "https://www.zaha-hadid.com/wp-content/uploads/2019/12/03_zha_sberbank_render_by_va_lowres.jpg",
  "https://www.zaha-hadid.com/wp-content/uploads/2019/12/04_zha_sberbank_render_by_zha_lowres.jpg"
];

const upsideKuntsevoPhotos = [
  "https://pics.rbc.ru/v2_companies_s3/resized/960xH/media/company_press_release_image/01eb3989-3424-4ab7-ab42-f54995575e06.jpg"
];

const upsideTowersPhotos = [
  "https://gamma-formwork.com/wp-content/uploads/2024/05/%D0%9A%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B8-%D0%B4%D0%BB%D1%8F-%D1%81%D0%B0%D0%B9%D1%82%D0%B0-opalubka-gamma1-860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/05/2024-05-02_14-34-51-1-860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/05/%D0%B0%D0%BF%D1%81%D0%B0%D0%B9%D0%B4%D0%BE%D0%BF.jpg-860x575.png",
  "https://gamma-formwork.com/wp-content/uploads/2024/05/2024-05-02_15-52-10-860x575.png"
];

const tashkentOverpassPhotos = [
  "https://www.spot.uz/media/img/2023/10/u8CsVp16986776172324_l.jpg"
];

export const projectsData = [
  {
    slug: "sbercity-rublevo-arkhangelskoe",
    title: "ЖК «СберСити в Рублёво-Архангельском» А29",
    location: "Москва",
    image: sberCityPhotos[0],
    heroImage: sberCityPhotos[1],
    gallery: sberCityPhotos,
    text: [
      "СберСити - комплексный проект застройки поймы Москвы-реки в Рублёво-Архангельском. Для монолитных работ на объекте применялись опалубочные системы «ГАММА».",
      "Проект включает жилые кварталы, деловой кластер, социальные объекты и инженерную инфраструктуру. Комплект опалубки подбирался с учетом масштаба и этапности строительства.",
      "BARSO сопровождает такие объекты поставкой, подбором решений и технической поддержкой на площадке."
    ]
  },
  {
    slug: "arena-towers",
    title: "ЖК Arena Towers",
    location: "Астана",
    image: arenaTowersPhotos[0],
    heroImage: arenaTowersPhotos[1],
    gallery: arenaTowersPhotos,
    text: [
      "Arena Towers - жилой квартал в составе бигвилля Arena в Астане. Комплекс отличается современной архитектурой, переменной этажностью и развитой внутренней инфраструктурой.",
      "На строительстве применялись опалубочные системы «ГАММА Каскад» для монолитного каркаса и повторяемых циклов работ."
    ]
  },
  {
    slug: "sberbank-technopark",
    title: "Технопарк Сбербанка",
    location: "Сколково",
    image: sberTechPhotos[0],
    heroImage: sberTechPhotos[1],
    gallery: sberTechPhotos,
    text: [
      "Технопарк Сбербанка в Сколково - один из самых узнаваемых технологических объектов Москвы. Архитектурная концепция разработана бюро Zaha Hadid Architects.",
      "Здание сочетает офисные, общественные и инженерные зоны, поэтому на объекте требовались надежные решения для сложной геометрии монолитных конструкций."
    ]
  },
  {
    slug: "upside-kuntsevo",
    title: "Бизнес-центр Upside Kuntsevo",
    location: "Москва",
    image: upsideKuntsevoPhotos[0],
    heroImage: upsideKuntsevoPhotos[0],
    gallery: upsideKuntsevoPhotos,
    text: [
      "Upside Kuntsevo - бизнес-центр класса «А» на западе Москвы. Объект состоит из двух корпусов, объединенных общественными пространствами и стеклянной галереей.",
      "Для эффективного темпа монолитных работ на объекте использовались опалубочные решения, подобранные под коммерческий каркас и график строительства."
    ]
  },
  {
    slug: "upside-towers",
    title: "ЖК Upside Towers",
    location: "Москва",
    image: upsideTowersPhotos[0],
    heroImage: upsideTowersPhotos[1],
    gallery: upsideTowersPhotos,
    text: [
      "Upside Towers - сверхквартал небоскребов в Огородном проезде. Проект включает высотные корпуса, социальную инфраструктуру и благоустроенные дворы.",
      "На объекте применялись опалубочные системы «ГАММА» для высотного монолитного строительства и стабильного цикла работ."
    ]
  },
  {
    slug: "tashkent-airport-overpass",
    title: "Путепровод к международному аэропорту Ташкента",
    location: "Ташкент",
    image: tashkentOverpassPhotos[0],
    heroImage: tashkentOverpassPhotos[0],
    gallery: tashkentOverpassPhotos,
    text: [
      "Проект реконструкции путепровода перед международным аэропортом Ташкента увеличил пропускную способность транспортного узла и улучшил движение к аэропорту.",
      "Для объекта была разработана специальная опалубка железобетонной балки длиной 42 м, рассчитанная под задачи мостового строительства."
    ]
  }
];

export function getProjectBySlug(slug) {
  return projectsData.find((project) => project.slug === slug);
}
