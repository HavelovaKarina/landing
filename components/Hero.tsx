import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.badge}>Новое поколение планирования</span>
        <h1 className={styles.title}>
          Все задачи команды — в одном понятном окне
        </h1>
        <p className={styles.subtitle}>
          Nova объединяет проекты, сроки и аналитику, чтобы команда тратила
          меньше времени на созвоны и больше — на результат.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Начать бесплатно
          </a>
          <a href="#features" className={styles.secondaryBtn}>
            Смотреть возможности
          </a>
        </div>
      </div>

      <div className={styles.mockup}>
        <div className={styles.windowBar}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.windowBody}>
          <div className={styles.sidebar}>
            <div className={styles.sidebarItemActive} />
            <div className={styles.sidebarItem} />
            <div className={styles.sidebarItem} />
            <div className={styles.sidebarItem} />
          </div>
          <div className={styles.board}>
            <div className={styles.card}>
              <strong>Дизайн главной</strong>
              <span>В работе · 3 задачи</span>
            </div>
            <div className={styles.card}>
              <strong>Интеграция API</strong>
              <span>Готово · 8 задач</span>
            </div>
            <div className={styles.card}>
              <strong>Запуск кампании</strong>
              <span>Запланировано</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}