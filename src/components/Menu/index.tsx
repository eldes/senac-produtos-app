import Link from 'next/link';
import styles from './styles.module.css';

export default function Menu() {
  return (
    <nav className={styles.root}>
      <Link href="/">Página inicial</Link>
      <Link href="/contato">Contato</Link>
      <Link href="https://mercadolivre.com.br" target="_blank">Mercado Livre</Link>
    </nav>
  );
}