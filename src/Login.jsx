import estilos from "./Login.module.css";

export default function Login() {
  return (
    <div className={estilos.container}>
      <div className={estilos.loginBox}>
        <h2>Bem-Vindo (a)<br />de Volta</h2>
        <p className={estilos.subtext}>Faça Login para Continuar</p>

        <form>
          <label htmlFor="email">E-mail:</label>
          <input type="email" id="email" placeholder="Digite seu e-mail" required />

          <label htmlFor="senha">Senha:</label>
          <input type="password" id="senha" placeholder="Digite sua senha" required />

          <button type="submit" className={estilos.btn}>Entrar</button>

          <div className={estilos.links}>
            <a href="#">Esqueci a senha</a>
            <a href="#">Cadastrar</a>
          </div>
        </form>
      </div>
    </div>
  );
}
