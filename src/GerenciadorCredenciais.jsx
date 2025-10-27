//Exercício 1 - Captura e Exibição de Dados
import { useState } from "react";
import ItemCredencial from "./ItemCredencial";
let id = 0;

const GerenciadorCredenciais = () => {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [listaCredenciais, setListaCredenciais] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setListaCredenciais((prev) => [...prev, { id, usuario, senha }]);
    setUsuario("");
    setSenha("");
    id += 1;
  };

  const removeCredential = (id) => {
    const novaLista = listaCredenciais.filter((item) => item.id !== id);
    setListaCredenciais(novaLista);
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
      <ul>
        {listaCredenciais.map((item) => {
          return (
            <li key={item.id}>
              <ItemCredencial
                senha={item.senha}
                usuario={item.usuario}
                removeCredential={removeCredential}
                id={item.id}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default GerenciadorCredenciais;
