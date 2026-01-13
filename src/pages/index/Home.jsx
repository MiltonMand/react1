import { useRef, useState } from "react";
import { AddButton, Container, Card, Input } from "./style";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const inputRef = useRef();

  function clickBotao() {
    setProdutos([
      { id: Math.random(), nome: inputRef.current.value },
      ...produtos,
    ]);

    inputRef.current.value = "";
  }

  function deletarProduto(id) {
    setProdutos(produtos.filter((produto) => produto.id !== id));
  }

  return (
    <Container>
      <h1>Lista de Compras</h1>
      <Input type="text" ref={inputRef} placeholder="produto..." />
      <AddButton onClick={clickBotao}>Adicionar</AddButton>

      <div id="cards">
      {produtos.map((produto) => (
        <Card key={produto.id}>
          <h3>{produto.nome}</h3>
          <button onClick={() => deletarProduto(produto.id)}>Deletar</button>
        </Card>
      ))}
      </div>
    </Container>
  );
}

export default Home;
