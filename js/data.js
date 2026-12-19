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
