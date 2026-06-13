import { HeaderContainer, Titulo } from "../styles/components/Header.styles";

export default function Header({ alternarTema }) {
  return (
    <HeaderContainer>
      <Titulo>Lista de Tarefas</Titulo>
      <button onClick={alternarTema}>Alternar Tema</button>
    </HeaderContainer>
  );
}