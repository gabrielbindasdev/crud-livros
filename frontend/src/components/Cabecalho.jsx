
import biblioteca from "../assets/biblioteca.png";

function Cabecalho(){
    return(
    <div>

    <img
    src={biblioteca}
    alt="logo-biblioteca"
    className="imagem-logo"
    />

    <h1>gerenciamento de livros</h1>
 
    </div>

    )
}

export default Cabecalho;