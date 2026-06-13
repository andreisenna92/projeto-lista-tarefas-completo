export default function Filtros({ setFiltro }) {
  return (
    <div>
      <button onClick={() => setFiltro("todas")}>Todas</button>
      <button onClick={() => setFiltro("ativas")}>Ativas</button>
      <button onClick={() => setFiltro("concluidas")}>Concluídas</button>
    </div>
  );
}