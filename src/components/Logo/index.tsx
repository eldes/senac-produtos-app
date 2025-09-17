import Image from 'next/image';
import styles from "./styles.module.css";

export default function Logo() {
  return (
    <span className={styles.root}>
      <Image src="/images/logo.svg" alt="info&cia" fill={true} style={{objectFit: "contain"}} />
    </span>
  )
}