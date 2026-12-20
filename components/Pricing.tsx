import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Старт',
    price: '0 ₽',
    note: 'Для небольших команд до 5 человек',
    features: ['3 активных проекта', 'Базовые доски', 'История 7 дней'],
    highlighted: false,
  },
  {
    name: 'Команда',
    price: '1 490 ₽',
    note: 'в месяц за пользователя',
    features: ['Неограниченные проекты', 'Автоматизация', 'Аналитика и отчёты'],
    highlighted: true,
  },
  {
    name: 'Бизнес',
    price: 'По запросу',
    note: 'Для крупных организаций',
    features: ['SSO и роли', 'Выделенная поддержка', 'SLA и аудит'],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <h2 className={styles.title}>Простые тарифы</h2>
          <p className={styles.subtitle}>
            Начните бесплатно и переходите на платный план, когда команда вырастет.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={
                plan.highlighted ? `${styles.card} ${styles.highlighted}` : styles.card
              }
            >
              <h3 className={styles.planName}>{plan.name}</h3>
              <div className={styles.price}>{plan.price}</div>
              <p className={styles.note}>{plan.note}</p>

              <ul className={styles.list}>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <button type="button" className={styles.btn}>
                Выбрать тариф
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}