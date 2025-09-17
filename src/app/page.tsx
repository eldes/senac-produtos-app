'use client'
import "./page.css";
import ProductList from '@/components/ProductList';
import axios, { AxiosResponse } from 'axios';
import { useState } from 'react';

export default function Home() {

  const [produtos, setProdutos] = useState([]);

  function sucesso(response: AxiosResponse) {
    setProdutos(response.data);
  }

  function falha() {
    alert("FALHOU!");
  }

  //TODO: Conexão dentro de useEffect()
  
  axios.get("https://produtos-server.onrender.com/api/produtos")
  .then(sucesso)
  .catch(falha);

  return (
    <>
      <h1>Home</h1>
      <ProductList produtos={produtos}/>
    </>
  );
}
