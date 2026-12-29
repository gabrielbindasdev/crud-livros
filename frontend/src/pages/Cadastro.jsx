
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Cadastro.css";

function Cadastro() {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const navigate = useNavigate();

    async function cadastrar(e) {
        e.preventDefault();

        try {
            await axios.post("http://localhost:8080/usuarios/cadastrar", {
                nome: nome,
                email: email,
                senha: senha
            });

            alert("Cadastro feito com sucesso!");

            setNome("");
            setEmail("");
            setSenha("");

            alert("ola seja bem vindo " + nome)

            navigate("/livros");

        } catch (erro) {
            console.error("Erro ao cadastrar:", erro);

            const mensagem = erro.response?.data?.detail;

            alert(mensagem || "Erro ao cadastrar usuário! Verifique se o e-mail já está cadastrado.");
        }
    }

    return (
        <div className="container-cadastro">

            <h1>Cadastro</h1>

            <form onSubmit={cadastrar}>

                <input
                    type="text"
                    placeholder="Digite seu nome completo"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                />

                <button type="submit">
                    Finalizar Cadastro
                </button>

        

                <Link to="/login">
                    <button>
                        Ja tem uma conta? Clique aqui
                    </button>
                </Link>

            </form>

        </div>
    );
}

export default Cadastro;
