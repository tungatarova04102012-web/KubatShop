import React from "react";
import styles from "../styles/KubatSoft.module.css";

/* ----------------------------------------------------------
   Простые SVG-иконки (замена lucide-react, ничего ставить не надо)
----------------------------------------------------------- */
const iconProps = (size) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
});

const MapPin = ({ size = 16, className }) => (
  <svg {...iconProps(size)} className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Phone = ({ size = 16, className }) => (
  <svg {...iconProps(size)} className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const Clock = ({ size = 16, className }) => (
  <svg {...iconProps(size)} className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const PenLine = ({ size = 16, className }) => (
  <svg {...iconProps(size)} className={className}>
    <path d="M12 19l7-7 3 3-7 7-3-3z" />
    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    <path d="M2 2l7.586 7.586" />
    <circle cx="11" cy="11" r="2" />
  </svg>
);

const Backpack = ({ size = 22, className }) => (
  <svg {...iconProps(size)} className={className}>
    <path d="M6 9V6a6 6 0 0 1 12 0v3" />
    <path d="M6 9h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" />
    <path d="M9 13h6" />
    <path d="M9 21v-4h6v4" />
  </svg>
);

const NotebookPen = ({ size = 22, className }) => (
  <svg {...iconProps(size)} className={className}>
    <path d="M13.4 2.6a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L9 15l-4 1 1-4 7.4-7.4Z" />
    <path d="M4 6h.01" />
    <path d="M4 12h.01" />
    <path d="M4 18h.01" />
    <path d="M8 6h4" />
    <path d="M8 18h4" />
  </svg>
);

const Palette = ({ size = 22, className }) => (
  <svg {...iconProps(size)} className={className}>
    <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor" />
    <path d="M12 2a10 10 0 1 0 10 10c0-1-1-2-2-2h-2a2 2 0 0 1-2-2c0-.6.2-1 .5-1.5.3-.4.5-1 .5-1.5A5 5 0 0 0 12 2Z" />
  </svg>
);

const Ruler = ({ size = 22, className }) => (
  <svg {...iconProps(size)} className={className}>
    <path d="M16 3l5 5-13 13-5-5L16 3Z" />
    <path d="M14.5 4.5l2 2" />
    <path d="M11.5 7.5l2 2" />
    <path d="M8.5 10.5l2 2" />
    <path d="M5.5 13.5l2 2" />
  </svg>
);

const ShoppingBag = ({ size = 22, className }) => (
  <svg {...iconProps(size)} className={className}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const Check = ({ size = 16, className }) => (
  <svg {...iconProps(size)} className={className}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/* ----------------------------------------------------------
   ДАННЫЕ МАГАЗИНА — меняйте здесь
----------------------------------------------------------- */
const SHOP = {
  name: "Кубат",
  tagline: "Канцтовары для школы, офиса и творчества",
  city: "Каракол",
  address: "ул. Кыштобаева 22/2",
  mapUrl: "https://2gis.kg/karakol/search/%D0%9A%D1%8B%D1%88%D1%82%D0%BE%D0%B1%D0%B0%D0%B5%D0%B2%D0%B0%2022%2F2",
  phone: "+996 997 05 01 05",
  hours: "Пн–Вс: 9:00–18:00",
};

const CATEGORIES = [
  { icon: NotebookPen, title: "Тетради и блокноты", desc: "Клетка, линейка, на пружине" },
  { icon: PenLine, title: "Ручки и карандаши", desc: "Гелевые, шариковые, чернографитные" },
  { icon: Backpack, title: "Рюкзаки и пеналы", desc: "Школьные и офисные" },
  { icon: Palette, title: "Творчество", desc: "Краски, кисти, картон, клей" },
  { icon: Ruler, title: "Чертёжные наборы", desc: "Линейки, циркули, транспортиры" },
  { icon: ShoppingBag, title: "Офисная бумага", desc: "А4, картриджи, папки" },
];

const PERKS = [
  "Всегда в наличии школьный набор №1",
  "Оптом — скидки для школ и компаний",
  "Свежий завоз каждую неделю",
];

/* ============================================================
   SOFT — мягкий, дружелюбный стиль
============================================================ */
export default function KubatSoft() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            <PenLine size={18} />
          </div>
          <span className={styles.brandName}>{SHOP.name}</span>
        </div>
        <a href={SHOP.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.mapPill}>
          <MapPin size={14} /> Мы на карте
        </a>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <span className={styles.badge}>✏️ Собери портфель за один визит</span>
        <h1 className={styles.heroTitle}>
          Канцтовары,<br className={styles.brHide} /> которые радуют
        </h1>
        <p className={styles.heroText}>
          {SHOP.tagline}. Приветливый магазин по адресу {SHOP.address} — заходите за вдохновением.
        </p>
        <div className={styles.heroActions}>
          <a href="#catalog" className={styles.primaryButton}>
            Смотреть товары
          </a>
          <a href={SHOP.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.secondaryButton}>
            Проложить маршрут
          </a>
        </div>
      </section>

      <section className={styles.perksSection}>
        <div className={styles.perksGrid}>
          {PERKS.map((p) => (
            <div key={p} className={styles.perkCard}>
              <div className={styles.perkIconBox}>
                <Check size={16} />
              </div>
              <p className={styles.perkText}>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="catalog" className={styles.catalog}>
        <h2 className={styles.sectionTitle}>Что у нас есть</h2>
        <p className={styles.sectionSubtitle}>Выбирайте по категориям</p>
        <div className={styles.grid}>
          {CATEGORIES.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className={styles.card}>
              <div className={i % 2 === 0 ? styles.cardIconBoxLight : styles.cardIconBoxDark}>
                <Icon size={22} />
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDesc}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contacts" className={styles.contactsSection}>
        <div className={styles.contacts}>
          <div>
            <h2 className={styles.contactsTitle}>Загляните к нам 💙</h2>
            <p className={styles.contactsLine}>
              <MapPin size={16} className={styles.contactsIcon} /> {SHOP.address}, {SHOP.city}
            </p>
            <p className={styles.contactsLine}>
              <Phone size={16} className={styles.contactsIcon} /> {SHOP.phone}
            </p>
            <p className={styles.contactsLine}>
              <Clock size={16} className={styles.contactsIcon} /> {SHOP.hours}
            </p>
          </div>
          <a href={SHOP.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.mapButton}>
            <MapPin size={24} />
            Открыть в 2ГИС
          </a>
        </div>
      </section>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} {SHOP.name} · сделано с заботой
      </footer>
    </div>
  );
}