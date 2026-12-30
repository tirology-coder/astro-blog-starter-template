/**
 * Единственная точка редактирования контента и внешнего вида сайта.
 * Для нового проекта измените только этот файл. SEO-контент и значения metadata готовит ИИ из фактов проекта; шаблон только выводит их. Favicon и PWA icons генерируются автоматически.
 */
export const siteConfig = {
  site: {
    name: "Northline Studio",
    title: "Northline Studio — независимая цифровая студия",
    shortName: "Northline",
    description: "Независимая студия цифровых решений. Услуги, проекты и контакты.",
    language: "ru",
    url: "https://astro-blog-starter-template.tirology.workers.dev",
    themeColor: "#111315",
    theme: "dark",
    accent: "red",
    schema: {
      "@type": "Organization",
      // AI adds only verified Schema.org properties here (e.g. address, telephone, sameAs).
    },
  },
  brand: {
    mark: "N",
    name: "NORTHLINE",
    tagline: "INDEPENDENT STUDIO",
  },
  navigation: [
    { label: "Услуги", href: "#services" },
    { label: "О подходе", href: "#about" },
    { label: "Проекты", href: "#projects" },
    { label: "Контакты", href: "#contact" },
  ],
  hero: {
    eyebrow: "НЕЗАВИСИМАЯ СТУДИЯ / DIGITAL",
    title: "Создаём решения",
    highlight: "для реальных задач.",
    description: "Коротко объясните, чем занимается проект, для кого он работает и какую задачу помогает решить.",
    primaryAction: { label: "Обсудить задачу", href: "#contact" },
    secondaryAction: { label: "Посмотреть направления", href: "#services" },
    panelLabel: "PROJECT OVERVIEW",
    panelTitle: "От идеи до результата",
    panelItems: ["Стратегия и планирование", "Разработка и запуск", "Поддержка и развитие"],
  },
  sections: [
    {
      enabled: true,
      type: "intro",
      id: "about",
      eyebrow: "ПОДХОД",
      title: "Сначала задача. Затем инструмент.",
      text: "Опишите принцип работы, специализацию или позиционирование компании. Этот блок подходит для краткого представления бизнеса, продукта или автора.",
      points: ["Понятная специализация", "Прозрачный процесс", "Результат без лишней сложности"],
    },
    {
      enabled: true,
      type: "services",
      id: "services",
      eyebrow: "НАПРАВЛЕНИЯ",
      title: "Чем можем быть полезны",
      description: "Перечислите основные услуги, продукты или направления работы.",
      items: [
        { title: "Консультация", text: "Разбор задачи, исходных условий и возможных решений.", meta: "01" },
        { title: "Реализация", text: "Практическая работа по согласованному объёму и плану.", meta: "02" },
        { title: "Сопровождение", text: "Поддержка, улучшения и дальнейшее развитие.", meta: "03" },
      ],
    },
    {
      enabled: false,
      type: "products",
      id: "products",
      eyebrow: "ПРОДУКТЫ",
      title: "Каталог продуктов",
      description: "Включите этот блок, если сайт представляет товары или отдельные продуктовые предложения.",
      items: [
        { title: "Продукт 01", text: "Краткое описание назначения, состава или ключевой особенности.", meta: "PRODUCT", href: "" },
        { title: "Продукт 02", text: "Краткое описание назначения, состава или ключевой особенности.", meta: "PRODUCT", href: "" },
      ],
    },
    {
      enabled: true,
      type: "projects",
      id: "projects",
      eyebrow: "ПРИМЕРЫ РАБОТЫ",
      title: "Проекты и направления",
      description: "Покажите реальные проекты, товары, кейсы или портфолио. Не публикуйте вымышленные результаты.",
      items: [
        { title: "Проект / продукт 01", text: "Краткое описание задачи и результата.", tag: "CASE STUDY", href: "" },
        { title: "Проект / продукт 02", text: "Краткое описание задачи и результата.", tag: "PRODUCT", href: "" },
      ],
    },
    {
      enabled: true,
      type: "process",
      id: "process",
      eyebrow: "ПРОЦЕСС",
      title: "Простой порядок работы",
      items: [
        { title: "Знакомство", text: "Формулируем задачу, контекст и ограничения." },
        { title: "План", text: "Согласуем объём, сроки и ожидаемый результат." },
        { title: "Работа", text: "Выполняем согласованные этапы и показываем прогресс." },
      ],
    },
    {
      enabled: true,
      type: "faq",
      id: "faq",
      eyebrow: "FAQ",
      title: "Частые вопросы",
      items: [
        { question: "С чего начать?", answer: "Опишите задачу и приложите исходные материалы, если они есть." },
        { question: "Как формируется стоимость?", answer: "Стоимость определяется после согласования задачи и объёма работ." },
      ],
    },
  ],
  contact: {
    enabled: true,
    id: "contact",
    eyebrow: "СВЯЗЬ",
    title: "Расскажите о своей задаче.",
    description: "Добавьте подтверждённые способы связи. Пустые каналы автоматически не показываются.",
    email: "",
    phone: "",
    telegram: "",
    website: "",
    address: "",
    ctaLabel: "Связаться",
  },
  footer: {
    note: "КРАТКОЕ ОПИСАНИЕ ПРОЕКТА",
    copyright: "© 2026 Northline Studio",
  },
} as const;

export type SiteConfig = typeof siteConfig;
