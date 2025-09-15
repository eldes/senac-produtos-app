import "./page.css";
import produtos from '@/mocks/produtos';
import ProductList from '@/components/ProductList';
import Header from '@/components/Header';

export default function Home() {
  return (
    <>
      <h1>Home</h1>
      <ProductList produtos={produtos}/>
    </>
  );
}
