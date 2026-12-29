import { useState } from "react";
import axios from "axios";
import { Link, Navigate, useNavigate } from "react-router-dom";
import "./Login.css";

function Login(){

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    async function login(e) {
        e.preventDefault();
        
        try {


             const resposta = await axios.post(
                "http://localhost:8080/usuarios/login",
                {
                    email: email,
                    senha: senha
                });

            alert("Login realizado com sucesso!");

            const usuario = {
                id: resposta.data.id,
                nome: resposta.data.nome,
                email: resposta.data.email
            };

             localStorage.setItem("usuario", JSON.stringify(usuario));

            alert("ola " + usuario.nome);

            navigate("/livros"); 

            
            
        } catch (error) {

            console.error("Erro no login:", erro);
            alert("E-mail ou senha incorretos!");

            
        }
        
    }


    return(

        <div className="container-login">

        <h1>Login</h1>  

        <form onSubmit={login}>

         <input
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

        <input
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
        />

        <button type="submit"> Entrar</button>

        <Link to="/cadastro"> 
        <button>Não tem uma conta ? Realizar Cadastro</button>
        </Link>



        </form>


        </div>

    )


}

export default Login;