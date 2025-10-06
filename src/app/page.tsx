'use client'
import Loading from '@/components/Loading';
import "./page.css";
import ProductList from '@/components/ProductList';
import axios, { AxiosResponse } from 'axios';
import { useEffect, useState } from 'react';

export default function Home() {

  const [produtos, setProdutos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  function sucesso(response: AxiosResponse) {
    setProdutos(response.data);
  }

  function falha() {
    alert("FALHOU!");
  }

  function todoCaso() {
    setIsLoading(false);
  }

  function loadProdutos() {
    setIsLoading(true);
    axios.get("https://produtos-server.onrender.com/api/produtos")
    .then(sucesso)
    .catch(falha)
    .finally(todoCaso);
  }

  useEffect(loadProdutos, []);

  return (
    <>
      {(isLoading) && (<Loading />)}
      <h1>Home</h1>
      <ProductList produtos={produtos}/>
    </>
  );
}
