import ProductCard from '@/components/ProductCard';
import "./page.css";
import Produto from '@/models/Produto';
import produtos from '@/mocks/produtos';

export default function Home() {
  
  function mapear(produto: Produto) {
    return (
      <ProductCard
        key={produto.id}
        nome={produto.nome}
        fotoUrl={produto.fotoUrl}
        preco={produto.preco}
      />
    );
  }
  
  return (
    <>
      <h1>Info & Cia</h1>
      <ul className="produtos">
        {produtos.map(mapear)}
      </ul>
    </>
  );
}
