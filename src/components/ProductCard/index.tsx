type Props = {
  nome: string;
  fotoUrl: string;
  preco: number;
}

export default function ProductCard(props: Props) {
  return (
    <li className="produto">
      <span className="nome">{props.nome}</span>
      <img className="foto" src={props.fotoUrl} alt={props.nome} style={{width: 256, height: "auto"}} />
      <span className="preco">R$ {props.preco}</span>
    </li>
  );
}