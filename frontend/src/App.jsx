
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Inicio from "./pages/Inicio";
import Livros from "./pages/Livros";
import Cadastro from "./pages/Cadastro";
import Login from "./pages/Login";

function App(){

return(
    <BrowserRouter>

    <nav>
        <Link to="/"> Inicio</Link>
        {" | "}
        <Link to="/Livros"> Livros</Link>
        {" | "}
        <Link to="/cadastro"> Cadastro</Link>
        {" | "}
        <Link to="/login"> Fazer login</Link>

    </nav>

    <Routes>

    <Route path="/" element={<Inicio />} />

    <Route path="/livros" element={<Livros />} />

    <Route path="/cadastro" element={<Cadastro />}></Route>

    <Route path="/login" element={<Login />}></Route>

    </Routes>
    
    
    </BrowserRouter>
)

}

export default App;