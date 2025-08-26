import estilos from "./Topo.module.css";
import { FaSearch, FaUser } from "react-icons/fa";

export default function Topo() {
  return (
    <header className={estilos.topo}>
      <div className={estilos.logo}>Zade's</div>

      <nav className={estilos.menu}>
        <a href="#">Inicio</a>
        <a href="#">Produtos</a>
        <a href="#">Categorias</a>
        <a href="#">Sobre</a>
      </nav>

      <div className={estilos.icones}>
        <FaSearch className={estilos.icone} />
        <FaUser className={estilos.icone} />
      </div>
    </header>
  );
}
