/** Контакты и внешние ссылки */
export const site = {
  name: "NSBUGS",
  title: "Ника Саблина | Портфолио графического дизайнера",
  description: "Работы графического дизайнера: айдентика, упаковка, постеры и визуальные концепции.",
  email: "cometa.nv.01@mail.ru",
  telegram: "https://t.me/N6Ssa",
};

/** Тексты интерфейса */
export const ui = {
  nav: {
    about: "Обо мне",
    contact: "Контакты",
  },
  hero: {
    captionLeft: "Привет, я Ника — российский дизайнер, люблю эксперименты и архивирование",
    captionRight: "Цифровой дизайнер: создаю визуальные истории в брендинге и продуктовом дизайне",
  },
  footer: {
    heading: "Давай свяжемся",
    telegram: "Telegram",
    email: "Почта",
    backToTop: "Наверх",
    copied: "Скопировано!",
  },
  theme: {
    toggle: "Переключить светлую и тёмную тему",
  },
  a11y: {
    mainNav: "Основная навигация",
    breadcrumb: "Навигационная цепочка",
  },
  notFound: {
    title: "Упс!",
    text: "Временно недоступно, но я скоро вернусь! Следите за обновлениями.",
    link: "На главную",
  },
};

const base = import.meta.env?.BASE_URL ?? new URL("../", import.meta.url).pathname;

/** Внутренние пути сайта (GitHub Pages: /portfolio/) */
export const paths = {
  home: base,
  about: `${base}#about`,
  contact: `${base}#contact`,
  notFound: `${base}404.html`,
};

/** Только проекты, выбранные для текущего портфолио. */
export const works = [
  {
    slug: "bukmi",
    title: "Букми",
    category: "Шрифтовой дизайн · Интерактивная презентация",
    description: "Авторский акцентный шрифт: от первых эскизов и построения букв до плакатов и интерактивного тестера.",
    cover: `${base}images/bukmi-cover.jpg`,
    alt: "Крупная надпись «Букми» на фоне цветочного луга",
    url: `${base}bukmi/`,
    sourceUrl: "https://n6ssa.github.io/bukmi-presentation/?v=3c4b95f#development",
  },
  {
    slug: "bureau",
    title: "Бюро решений",
    category: "Веб-дизайн · Презентация",
    description: "Дизайн сайта для бухгалтерского бюро — партнёра 1С.",
    cover: `${base}bureau-slides/1.jpg`,
    alt: "Обложка презентации проекта «Бюро решений»",
    url: `${base}bureau/`,
  },
  {
    slug: "cinema-4d",
    title: "Робот и башня",
    category: "3D · Cinema 4D",
    description: "Рабочие кадры 3D-сцены с роботом, панорамным лифтом и выставочной галереей.",
    cover: `${base}cinema-4d/download-2.jpg`,
    alt: "Общий план башни и городского окружения в Cinema 4D",
    url: `${base}cinema-4d/`,
  },
];
