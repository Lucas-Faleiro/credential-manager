import { useState } from "react";

const ItemCredencial = ({ senha, usuario, removeCredential, id }) => {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <>
      <div>Usuario: {usuario}</div>
      <div>Senha: {mostrarSenha ? senha : "*".repeat(senha.length)}</div>
      <button onClick={() => setMostrarSenha(!mostrarSenha)}>
        Mostrar/Ocultar
      </button>
      <button onClick={() => removeCredential(id)}>Excluir</button>
    </>
  );
};

export default ItemCredencial;
