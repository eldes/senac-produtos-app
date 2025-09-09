import "./page.css";
import produtos from '@/mocks/produtos';
import ProductList from '@/components/ProductList';

export default function Home() {
  return (
    <>
      <h1>Info & Cia</h1>
      <ProductList produtos={produtos}/>
    </>
  );
}
