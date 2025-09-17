import styles from "./styles.module.css";

type Props = {
  nome: string;
  fotoUrl: string;
  preco: number;
}

export default function ProductCard(props: Props) {
  return (
    <li className={styles.root}>
      <span className={styles.nome}>{props.nome}</span>
      <span className={styles.foto}>
        <img src={props.fotoUrl} alt={props.nome} style={{width: 256, height: "auto"}} />
        </span> 
      <span className={styles.preco}>R$ {props.preco}</span>
    </li>
  );
}