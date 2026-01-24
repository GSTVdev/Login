import { useState } from "react";
import faserLogin from "../services/api";

function Formulario() {
  const [menssagen, setMenssagen] = useState("");

  function login(event) {
    event.preventDefault();
    const { usuario, senha } = event.target.elements;

    const log = faserLogin(usuario.value, senha.value);
    setMenssagen(
      log
        ? `Olá ${log.name} logado com sucesso. Seu id ${log.id}`
        : "Usuario ou senha incorreto...",
    );
  }

  return (
    <div>
      <form onSubmit={login}>
        <h2>Login</h2>

        <input name="usuario" type="text" id="usuario" placeholder="Usuario" />
        <input name="senha" type="password" id="senha" placeholder="Senha" />

        <button type="submit"> Enter</button>

        <p id="menssagen">{menssagen}</p>
      </form>
    </div>
  );
}

export default Formulario;
