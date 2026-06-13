import { useState } from "react";

export default function FormularioTarefa({ adicionarTarefa }) {
  const [texto, setTexto] = useState("");
  const enviar = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    adicionarTarefa(texto);
    setTexto("");
  };

  return (
    <form onSubmit={enviar}>
      <input value={texto} onChange={(e)=>setTexto(e.target.value)} placeholder="Nova tarefa"/>
      <button type="submit">Adicionar</button>
    </form>
  );
}