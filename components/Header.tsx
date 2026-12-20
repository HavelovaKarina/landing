import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Nova<span>.</span>
        </Link>

        <nav className={styles.nav} aria-label="Основная навигация">
          <Link href="#features">Возможности</Link>
          <Link href="#pricing">Тарифы</Link>
        </nav>

        <Link href="#pricing" className={styles.cta}>
          Попробовать
        </Link>
      </div>
    </header>
  );
}