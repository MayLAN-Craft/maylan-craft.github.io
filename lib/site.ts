export const links = {
  season3: "https://maylan.ru/3rd-season/",
  discord: "https://discord.gg/vW5V8bKhve",
  telegram: "https://t.me/maylancraft_bot",
  map: "https://maylan.dynmap.xyz/",
  wiki: "https://maylan.ru/docs/",
  rules: "https://maylan.ru/docs/rules/",
  faq: "https://maylan.ru/docs/faq/",
  voiceChatInstall: "https://modrepo.de/minecraft/voicechat/wiki/installation",
} as const;

export const seasonBanner = {
  badge: "Сезон 3",
  eyebrow: "Старт 8 декабря 2026 · Minecraft 26.4 Deep Freeze",
  title: "Третий сезон уже стартовал",
  text: "Переход на Fabric, единый чат с Discord и Telegram, дейстрики, система MDP, новые достижения BACAP 1.22 и временные ивенты.",
  highlights: ["Minecraft 26.4", "Fabric", "MaylanChat", "Дейстрики", "MDP", "BACAP 1.22"],
  cta: "Что нового в 3 сезоне",
  href: links.season3,
} as const;

export const pillars = [
  {
    block: "grass",
    title: "Без приватов",
    text: "Никаких регионов и флагов. За порядком следит CoreProtect: любой гриф находится и откатывается.",
  },
  {
    block: "stone",
    title: "Без частых вайпов",
    text: "Мир живёт как можно дольше. С выходом новых версий мы просто расширяем границы.",
  },
  {
    block: "gold",
    title: "Без pay-to-win",
    text: "Платных привилегий, влияющих на игру, нет. Все играют в равных условиях.",
  },
  {
    block: "diamond",
    title: "Надолго",
    text: "Хостинг оплачен больше чем на 30 месяцев вперёд — сервер не закроется через пару недель.",
  },
] as const;

const doc = (path: string) => `${links.wiki}features/${path}/`;

export const mechanics = [
  {
    title: "Единый чат",
    text: "MaylanChat: головы игроков, таблист по измерениям и общий чат Minecraft ↔ Discord ↔ Telegram с привязкой /link.",
    href: doc("chat"),
  },
  {
    title: "Дейстрики",
    text: "Серии дней подряд на сервере с цветными значками у ника, заморозкой и топом /daystreak top.",
    href: doc("daystreaks"),
  },
  {
    title: "1000+ достижений",
    text: "Пак BACAP с двенадцатью вкладками новых достижений, опытом и коллекционными трофеями в награду.",
    href: doc("advancements"),
  },
  {
    title: "Проверка на гриф",
    text: "Команда /co i доступна всем: видно, кто сломал блок или открыл сундук.",
    href: doc("core-protect"),
  },
  {
    title: "Система MDP",
    text: "Фоновый анализ честности игры вместо обычного античита: без лагов, отбрасываний и поломанных механик.",
    href: doc("mdp"),
  },
  {
    title: "Голосовой чат",
    text: "Simple Voice Chat: слышно тех, кто рядом, плюс приватные групповые каналы.",
    href: doc("simple-voice-chat"),
  },
  {
    title: "Кастомная музыка",
    text: "AudioPlayer: загружайте свои .mp3/.wav треки на пластинки, козьи рога и головы через /audioplayer.",
    href: doc("custom-discs"),
  },
  {
    title: "3D-карта мира",
    text: "BlueMap в браузере: игроки в реальном времени и ваши метки с табличек.",
    href: doc("map"),
  },
  {
    title: "Скины",
    text: "Любой скин по нику, своей ссылке PNG или из меню /skins — его видят все игроки.",
    href: doc("skins"),
  },
] as const;

export const faq = [
  {
    q: "Нужна ли лицензия Minecraft?",
    a: "Нет. Сервер открыт и для лицензионных, и для пиратских клиентов. Владельцы лицензии могут включить вход без пароля командой /premium.",
  },
  {
    q: "Проходка платная?",
    a: "Сейчас заявки бесплатные. Платная проходка возможна в будущем, если стабильный онлайн вырастет до 20+ игроков и заявок станет очень много.",
  },
  {
    q: "Будут ли вайпы?",
    a: "Мир стараемся сохранять. Вайп возможен только при крупном обновлении Minecraft, которое меняет генерацию мира. Энд периодически обновляется.",
  },
  {
    q: "Обязателен ли RP?",
    a: "Нет. Это классическая песочница, RP-зоны появляются только по желанию игроков.",
  },
  {
    q: "Почему Fabric, а не Paper?",
    a: "Fabric сохраняет оригинальные ванильные механики сервера: все фермы и редстоун-схемы работают на 100%, в отличие от Paper. Ставить моды на клиент при этом не требуется.",
  },
  {
    q: "Какие моды можно ставить?",
    a: "Оптимизация, визуал, звук, интерфейс и миникарта без радаров — можно. Чит-клиенты, X-Ray, Baritone и радары игроков запрещены.",
  },
] as const;
