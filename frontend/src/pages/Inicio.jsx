
import Cabecalho from "../components/Cabecalho";
import { Link } from "react-router-dom";

function Inicio() {
    return (
        <div>
            <Cabecalho />

            <h2>Bem-vindo à biblioteca!</h2>

            <Link to="/livros">
                <button>Acessar livros</button>
            </Link>
        </div>
    );
}

export default Inicio;
