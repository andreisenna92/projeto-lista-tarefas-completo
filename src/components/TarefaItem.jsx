import { Card, Texto, Botao } from "../styles/components/Tarefa.styles";

export default function TarefaItem({ tarefa, concluirTarefa, removerTarefa }) {
  return (
    <Card>
      <Texto concluida={tarefa.concluida}>{tarefa.texto}</Texto>
      <div>
        <Botao onClick={() => concluirTarefa(tarefa.id)}>✓</Botao>
        <Botao onClick={() => removerTarefa(tarefa.id)}>X</Botao>
      </div>
    </Card>
  );
}