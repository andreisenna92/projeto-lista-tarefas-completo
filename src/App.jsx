import { useState } from "react";
import { ThemeProvider } from "styled-components";
import Header from "./components/Header";
import FormularioTarefa from "./components/FormularioTarefa";
import TarefaItem from "./components/TarefaItem";
import Filtros from "./components/Filtros";
import GlobalStyle from "./styles/GlobalStyle";
import { lightTheme, darkTheme } from "./styles/themes";
import { Container } from "./styles/components/Tarefa.styles";

export default function App() {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState("todas");

  const adicionarTarefa = (texto) =>
    setTarefas([...tarefas, { id: Date.now(), texto, concluida: false }]);

  const concluirTarefa = (id) =>
    setTarefas(tarefas.map(t => t.id === id ? {...t, concluida: !t.concluida} : t));

  const removerTarefa = (id) =>
    setTarefas(tarefas.filter(t => t.id !== id));

  const filtradas = tarefas.filter(t => {
    if (filtro === "ativas") return !t.concluida;
    if (filtro === "concluidas") return t.concluida;
    return true;
  });

  return (
    <ThemeProvider theme={temaEscuro ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Container>
        <Header alternarTema={() => setTemaEscuro(!temaEscuro)} />
        <FormularioTarefa adicionarTarefa={adicionarTarefa} />
        <Filtros setFiltro={setFiltro} />
        {filtradas.map(t => (
          <TarefaItem
            key={t.id}
            tarefa={t}
            concluirTarefa={concluirTarefa}
            removerTarefa={removerTarefa}
          />
        ))}
      </Container>
    </ThemeProvider>
  );
}