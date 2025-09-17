'use client';

import './page.css';
import TextField from '@/components/TextField';

export default function Contato() {
  let nome = "";
  let email = "";
  let assunto = "";
  let mensagem = "";

  function botaoEnviarOnClick() {
    alert(`${nome} ${email} ${assunto} ${mensagem}`);
  }

  function handleNomeChange(texto: string) {
    nome = texto;
  }

  function handleEmailChange(texto: string) {
    email = texto;
  }

  function handleAssuntoChange(texto: string) {
    assunto = texto;
  }

  function handleMensagemChange(texto: string) {
    mensagem = texto;
  }

  return (
    <>
      <h1>Contato</h1>
      <form action="" className="formContato">
        <TextField label="Nome" type="text" onChange={handleNomeChange} />
        <TextField label="E-mail" type="email" onChange={handleEmailChange} />
        <TextField label="Assunto" type="text" onChange={handleAssuntoChange} text="Mensagem do site" />
        <TextField label="Mensagem" type="text" multiline onChange={handleMensagemChange} />
        <button type="button" onClick={botaoEnviarOnClick}>Enviar</button>
      </form>
    </>
  );
}