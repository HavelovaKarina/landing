import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <strong>Nova</strong>
          <p>Помогаем командам работать спокойнее и результативнее.</p>
        </div>

        <div className={styles.links}>
          <Link href="#features">Возможности</Link>
          <Link href="#pricing">Тарифы</Link>
          <a href="mailto:hello@nova.example">hello@nova.example</a>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2026 Nova. Все права защищены.</span>
      </div>
    </footer>
  );
}