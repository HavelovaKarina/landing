import styles from './Features.module.css';

const features = [
  {
    title: 'Единое рабочее пространство',
    text: 'Проекты, документы и обсуждения собраны в одном месте — не нужно прыгать между сервисами.',
  },
  {
    title: 'Понятные сроки',
    text: 'Диаграмма загрузки показывает, кто и когда занят, и помогает избежать авралов.',
  },
  {
    title: 'Автоматизация рутины',
    text: 'Повторяющиеся шаги выполняются сами: статусы, напоминания и отчёты.',
  },
  {
    title: 'Прозрачная аналитика',
    text: 'Дашборды показывают прогресс и узкие места без ручной сборки таблиц.',
  },
  {
    title: 'Быстрый поиск',
    text: 'Любая задача, файл или комментарий находятся за пару секунд по ключевым словам.',
  },
  {
    title: 'Безопасность данных',
    text: 'Ролевой доступ, резервные копии и шифрование по умолчанию.',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <h2 className={styles.title}>Всё, что нужно команде</h2>
          <p className={styles.subtitle}>
            Инструменты подобраны так, чтобы не перегружать интерфейс и помогать
            работать каждый день.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((item) => (
            <article key={item.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}