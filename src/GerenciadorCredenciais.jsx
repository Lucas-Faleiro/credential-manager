//Exercício 1 - Captura e Exibição de Dados
import { useState } from "react";

const GerenciadorCredenciais = () => {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsuario("");
    setSenha("");
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="user">Usuário</label>
        <input
          type="text"
          name="user"
          id="user"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />
        <label htmlFor="password">Senha</label>
        <input
          type="password"
          name="password"
          id="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <button>Salvar Credencial</button>
      </form>
      <div>Usuário: {usuario}</div>
      <div>Senha: {senha}</div>
    </div>
  );
};

export default GerenciadorCredenciais;
