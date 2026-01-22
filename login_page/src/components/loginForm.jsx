import { useState } from "react";
import faserLogin from "../services/api";
function Formulario() {
  const [menssagem, setMenssagem] = useState("");

  function login(event) {
    event.preventDefault();

    const { usuario, senha } = event.target.elements;

    const log = faserLogin(usuario.event, senha.event);

    setMenssagem(
      log
        ? `Olá ${log.name} logado com sucesso`
        : "Usuario ou senha incorreto! ",
    );
  }

  return (
    <div>
      <form onSubmit={login}>
        <h2>Login</h2>

        <input name="usuario" type="text" id="usuario" placeholder="Usuario" />
        <input name="senha" type="password" id="senha" placeholder="Senha" />

        <button type="submit">Enter</button>

        <p id="menssagem">{menssagem}</p>
      </form>
    </div>
  );
}
export default Formulario;
