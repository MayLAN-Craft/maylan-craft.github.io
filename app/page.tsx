import Image from "next/image";
import { OnlineStatus } from "@/components/OnlineStatus";
import { OreButton } from "@/components/OreButton";
import { Panorama } from "@/components/Panorama";
import { SeasonBanner } from "@/components/SeasonBanner";
import { faq, links, mechanics, pillars } from "@/lib/site";
import logo from "@/public/logo.png";
import styles from "./page.module.css";

const nav = [
  { href: "#about", label: "О сервере" },
  { href: "#mechanics", label: "Механики" },
  { href: "#join", label: "Как попасть" },
  { href: "#faq", label: "Вопросы" },
];

export default function Home() {
  return (
    <>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <a href="#top" className={styles.brand}>
            Maylan Craft
          </a>
          <nav className={styles.nav} aria-label="Разделы страницы">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className={styles.topbarLinks}>
            <a
              href={links.season3}
              className={styles.seasonLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              3 сезон
            </a>
            <a href={links.map} target="_blank" rel="noopener noreferrer">
              Карта
            </a>
            <a href={links.wiki} target="_blank" rel="noopener noreferrer">
              Вики
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <Panorama className={styles.panorama} />
          <div className={styles.heroShade} />
          <div className={styles.heroInner}>
            <h1 className={styles.logo}>
              <Image
                src={logo}
                alt="Maylan Craft"
                sizes="(max-width: 760px) 92vw, 680px"
                priority
              />
            </h1>
            <p className={styles.splash}>Промасливаем!</p>
            <p className={styles.lead}>
              Приватный ванильный сервер Minecraft&nbsp;26.4+ на&nbsp;Fabric для игры
              в&nbsp;компании. Без&nbsp;приватов, частых вайпов и&nbsp;доната — вход только
              по&nbsp;заявке.
            </p>

            <OnlineStatus />

            <div className={styles.cta}>
              <OreButton href={links.discord} size="lg">
                Заявка в Discord
              </OreButton>
              <OreButton href={links.telegram} size="lg" variant="secondary">
                Заявка в Telegram
              </OreButton>
            </div>
          </div>
        </section>

        <SeasonBanner />

        <section id="about" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Ваниль, какой она должна быть</h2>
            <p>
              Никаких /god и&nbsp;/fly. Обычное выживание, в&nbsp;котором всё держится
              на&nbsp;доверии и&nbsp;правилах.
            </p>
          </div>
          <ul className={styles.pillars}>
            {pillars.map((p) => (
              <li key={p.title} className={styles.card}>
                <span className={styles.block} data-block={p.block} aria-hidden="true" />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="mechanics" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Немного сверх ванили</h2>
            <p>
              Серверные моды и&nbsp;датапаки, которые не&nbsp;ломают баланс, а&nbsp;делают игру
              вместе удобнее.
            </p>
          </div>
          <ul className={styles.mechanics}>
            {mechanics.map((m) => (
              <li key={m.title}>
                <a
                  href={m.href}
                  className={styles.mechanic}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <span className={styles.more} aria-hidden="true">
                    В вики →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="join" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Как попасть на сервер</h2>
            <p>На сервере работает белый список, поэтому сначала — короткая анкета.</p>
          </div>
          <ol className={styles.steps}>
            <li>
              <h3>Прочитайте правила</h3>
              <p>
                В анкете будут вопросы по ним.{" "}
                <a href={links.rules} target="_blank" rel="noopener noreferrer">
                  Открыть правила
                </a>
              </p>
            </li>
            <li>
              <h3>Подайте заявку</h3>
              <p>
                Через{" "}
                <a href={links.discord} target="_blank" rel="noopener noreferrer">
                  Discord-сервер
                </a>{" "}
                или{" "}
                <a href={links.telegram} target="_blank" rel="noopener noreferrer">
                  Telegram-бота
                </a>{" "}
                — как удобнее.
              </p>
            </li>
            <li>
              <h3>Дождитесь ответа</h3>
              <p>Если заявку приняли, вам придут адрес сервера и инструкция по входу.</p>
            </li>
            <li>
              <h3>Поставьте голосовой чат</h3>
              <p>
                Мод Simple Voice Chat лучше установить до первого захода.{" "}
                <a href={links.voiceChatInstall} target="_blank" rel="noopener noreferrer">
                  Как установить
                </a>
              </p>
            </li>
          </ol>
        </section>

        <section id="faq" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Частые вопросы</h2>
          </div>
          <div className={styles.faq}>
            {faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className={styles.faqMore}>
            Остальные ответы — в{" "}
            <a href={links.faq} target="_blank" rel="noopener noreferrer">
              полном FAQ
            </a>
            .
          </p>
        </section>

        <section className={styles.final}>
          <h2>Готовы играть?</h2>
          <p>Заявка занимает пару минут.</p>
          <div className={styles.cta}>
            <OreButton href={links.discord} size="lg">
              Заявка в Discord
            </OreButton>
            <OreButton href={links.telegram} size="lg" variant="secondary">
              Заявка в Telegram
            </OreButton>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>© 2026 Maylan Craft</p>
          <nav aria-label="Ссылки">
            <a href={links.season3} target="_blank" rel="noopener noreferrer">
              3 сезон
            </a>
            <a href={links.discord} target="_blank" rel="noopener noreferrer">
              Discord
            </a>
            <a href={links.telegram} target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
            <a href={links.map} target="_blank" rel="noopener noreferrer">
              Карта мира
            </a>
            <a href={links.wiki} target="_blank" rel="noopener noreferrer">
              Вики
            </a>
          </nav>
          <p className={styles.disclaimer}>
            Не является официальным продуктом Minecraft. Не одобрено и не связано с Mojang или
            Microsoft.
          </p>
        </div>
      </footer>
    </>
  );
}
