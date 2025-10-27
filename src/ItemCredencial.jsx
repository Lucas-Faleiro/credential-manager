import { useState } from "react";

const ItemCredencial = ({ senha }) => {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <>
      <div>Senha: {mostrarSenha ? senha : "*".repeat(senha.length)}</div>
      <button onClick={() => setMostrarSenha(!mostrarSenha)}>
        Mostrar/Ocultar
      </button>
    </>
  );
};

export default ItemCredencial;
