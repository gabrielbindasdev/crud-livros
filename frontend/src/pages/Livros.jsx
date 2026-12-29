
import { useReducer } from "react";
import axios from "axios";
import "../App.css";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import Cabecalho from "../components/Cabecalho";
import BuscaPorId from "../components/BuscaPorId";
import FormularioLivro from "../components/FormularioLivro";
import BuscaPorTitulo from "../components/BuscaPorTitulo";
import BuscarPeloAno from "../components/BuscarPeloAno";
import BuscaPorAutor from "../components/BuscaPorAutor";


const estadoInicial = {
    titulo: "",
    autor: "",
    anoPublicacao: "",
    idEdicao: null,

    idBusca: "",
    livroEncontrado: null,
    idBuscaEdicao: "",

    autorBusca: "",
    livrosEncontrados: [],
    buscouAutor: false,

    anoBusca: "",
    livrosEncontradosPeloAno: [],
    buscouAno: false,

    tituloBusca: "",
    livrosEncontradosPeloTitulo: [],
    buscouPeloTitulo: false,

    paginaAtual: 0
};


function reducer(estado, acao) {

    switch (acao.type) {

        case "ALTERAR_CAMPO":
            return {
                ...estado,
                [acao.campo]: acao.valor
            };

        case "LIVRO_ENCONTRADO":
            return {
                ...estado,
                livroEncontrado: acao.livro
            };

        case "PREPARAR_EDICAO":
            return {
                ...estado,
                titulo: acao.livro.titulo,
                autor: acao.livro.autor,
                anoPublicacao: acao.livro.anoPublicacao,
                idEdicao: acao.livro.id
            };

        case "RESULTADOS_AUTOR":
            return {
                ...estado,
                livrosEncontrados: acao.livros,
                buscouAutor: true
            };

        case "RESULTADOS_ANO":
            return {
                ...estado,
                livrosEncontradosPeloAno: acao.livros,
                buscouAno: true
            };

        case "RESULTADOS_TITULO":
            return {
                ...estado,
                livrosEncontradosPeloTitulo: acao.livros,
                buscouPeloTitulo: true
            };

        case "LIMPAR_FORMULARIO":
            return {
                ...estado,
                titulo: "",
                autor: "",
                anoPublicacao: "",
                idEdicao: null
            };

        default:
            return estado;
    }
}


function Livros() {

    // USE REDUCER

    const [estado, dispatch] = useReducer(
        reducer,
        estadoInicial
    );


    const queryClient = useQueryClient();

    const {
        titulo,
        autor,
        anoPublicacao,
        idEdicao,

        idBusca,
        livroEncontrado,
        idBuscaEdicao,

        autorBusca,
        livrosEncontrados,
        buscouAutor,

        anoBusca,
        livrosEncontradosPeloAno,
        buscouAno,

        tituloBusca,
        livrosEncontradosPeloTitulo,
        buscouPeloTitulo,

        paginaAtual
    } = estado;


    function alterarCampo(campo, valor) {

        dispatch({
            type: "ALTERAR_CAMPO",
            campo: campo,
            valor: valor
        });

    }


    const setTitulo = (valor) => alterarCampo("titulo", valor);
    const setAutor = (valor) => alterarCampo("autor", valor);
    const setAnoPublicacao = (valor) => alterarCampo("anoPublicacao", valor);

    const setIdBusca = (valor) => alterarCampo("idBusca", valor);
    const setIdBuscaEdicao = (valor) => alterarCampo("idBuscaEdicao", valor);

    const setAutorBusca = (valor) => alterarCampo("autorBusca", valor);
    const setAnoBusca = (valor) => alterarCampo("anoBusca", valor);
    const setTituloBusca = (valor) => alterarCampo("tituloBusca", valor);

    const {
        data: paginaLivros,
        isLoading,
        isError,
        error
    } = useQuery({


        queryKey: ["livros", paginaAtual],

        queryFn: async () => {

            const resposta = await axios.get(
                "http://localhost:8080/livros/page",
                {
                    params: {
                        page: paginaAtual,
                        size: 5
                    }
                }
            );
z
            return resposta.data;
        }

    });



    const livros = paginaLivros?.content ?? [];

    const totalLivros = paginaLivros?.totalElements ?? 0;

    const totalPaginas = paginaLivros?.totalPages ?? 0;


    const cadastrarMutation = useMutation({

        mutationFn: (livro) => {

            return axios.post(
                "http://localhost:8080/livros",
                livro
            );

        },

        onSuccess: async () => {

            alert("Livro cadastrado com sucesso!");

            dispatch({
                type: "LIMPAR_FORMULARIO"
            });
            await queryClient.invalidateQueries({
                queryKey: ["livros"]
            });

        },

        onError: (erro) => {

            console.error("Erro ao cadastrar livro:", erro);

        }

    });


    function cadastrarLivro(event) {

        event.preventDefault();

        const livro = {
            titulo: titulo,
            autor: autor,
            anoPublicacao: Number(anoPublicacao)
        };

        cadastrarMutation.mutate(livro);

    }

    const atualizarMutation = useMutation({

        mutationFn: ({ id, livro }) => {

            return axios.put(
                `http://localhost:8080/livros/${id}`,
                livro
            );

        },

        onSuccess: async () => {

            alert("Livro atualizado com sucesso!");

            dispatch({
                type: "LIMPAR_FORMULARIO"
            });

            await queryClient.invalidateQueries({
                queryKey: ["livros"]
            });

        },

        onError: (erro) => {

            console.error("Erro ao atualizar livro:", erro);

        }

    });


    function atualizarLivro(event) {

        event.preventDefault();

        const livro = {
            titulo: titulo,
            autor: autor,
            anoPublicacao: Number(anoPublicacao)
        };

        atualizarMutation.mutate({
            id: idEdicao,
            livro: livro
        });

    }



    const excluirMutation = useMutation({

        mutationFn: (id) => {

            return axios.delete(
                `http://localhost:8080/livros/${id}`
            );

        },

        onSuccess: async () => {

            alert("Livro excluído com sucesso!");

            if (livros.length === 1 && paginaAtual > 0) {

                dispatch({
                    type: "ALTERAR_CAMPO",
                    campo: "paginaAtual",
                    valor: paginaAtual - 1
                });

            }

            await queryClient.invalidateQueries({
                queryKey: ["livros"]
            });

        },

        onError: (erro) => {

            console.error("Erro ao excluir livro:", erro);

        }

    });


    async function excluirLivro(id) {

        const confirmar = window.confirm(
            "Tem certeza que deseja excluir este livro?"
        );

        if (!confirmar) {
            return;
        }

        excluirMutation.mutate(id);

    }


    async function buscarlivroporidparaatualizar(id) {

        try {

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarporid/${id}`
            );

            dispatch({
                type: "PREPARAR_EDICAO",
                livro: resposta.data
            });

        } catch (erro) {

            console.log("Erro:", erro);
            alert("Esse ID de livro não existe");

        }

    }



    async function buscarlivroporid(id) {

        try {

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarporid/${id}`
            );

            dispatch({
                type: "LIVRO_ENCONTRADO",
                livro: resposta.data
            });

        } catch (erro) {

            console.log(erro);
            alert("Erro ao buscar livro com ID " + id);

        }

    }


    async function buscarpeloautor() {

        dispatch({
            type: "RESULTADOS_AUTOR",
            livros: []
        });

        try {

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarpeloautor/${autorBusca}`
            );

            dispatch({
                type: "RESULTADOS_AUTOR",
                livros: resposta.data
            });

        } catch (erro) {

            console.error("Erro ao buscar pelo autor:", erro);

        }

    }


    async function buscarpeloano() {

        dispatch({
            type: "RESULTADOS_ANO",
            livros: []
        });

        try {

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarpeloano/${anoBusca}`
            );

            dispatch({
                type: "RESULTADOS_ANO",
                livros: resposta.data
            });

        } catch (erro) {

            console.error("Erro ao buscar pelo ano:", erro);

        }

    }


    async function buscarpelotitulo() {

        dispatch({
            type: "RESULTADOS_TITULO",
            livros: []
        });

        try {

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarpelotitulo/${tituloBusca}`
            );

            dispatch({
                type: "RESULTADOS_TITULO",
                livros: resposta.data
            });

        } catch (erro) {

            console.error("Erro ao buscar pelo título:", erro);

        }

    }


    // JSX

    return (

        <div>

            <Cabecalho />

            <div className="relatorio-livros">

                <h2>Total de livros cadastrados</h2>

                <h1>{totalLivros}</h1>

            </div>



            <BuscaPorId
                idBusca={idBusca}
                setIdBusca={setIdBusca}
                buscarLivro={buscarlivroporid}
                livroEncontrado={livroEncontrado}
            />


            <h2>Buscar livro para editar</h2>

            <input
                type="number"
                placeholder="Digite o ID do livro"
                value={idBuscaEdicao}
                onChange={(e) => setIdBuscaEdicao(e.target.value)}
            />

            <button
                onClick={() =>
                    buscarlivroporidparaatualizar(idBuscaEdicao)
                }
            >
                Buscar livro
            </button>


            <BuscaPorAutor
                autorBusca={autorBusca}
                setAutorBusca={setAutorBusca}
                buscarpeloautor={buscarpeloautor}
                buscouAutor={buscouAutor}
                livrosEncontrados={livrosEncontrados}
            />

            <FormularioLivro
                titulo={titulo}
                setTitulo={setTitulo}

                autor={autor}
                setAutor={setAutor}

                anoPublicacao={anoPublicacao}
                setAnoPublicacao={setAnoPublicacao}

                idEdicao={idEdicao}

                cadastrarLivro={cadastrarLivro}
                atualizarLivro={atualizarLivro}
            />

            {(cadastrarMutation.isPending || atualizarMutation.isPending) && (
                <p>Salvando livro...</p>
            )}


            <BuscarPeloAno
                anoBusca={anoBusca}
                setAnoBusca={setAnoBusca}

                buscarpeloano={buscarpeloano}

                buscouAno={buscouAno}
                livrosEncontradosPeloAno={livrosEncontradosPeloAno}
            />


            <BuscaPorTitulo
                tituloBusca={tituloBusca}
                setTituloBusca={setTituloBusca}

                buscarpelotitulo={buscarpelotitulo}

                buscouPeloTitulo={buscouPeloTitulo}
                livrosEncontradosPeloTitulo={livrosEncontradosPeloTitulo}
            />
            <h2>Livros cadastrados</h2>

            {isLoading && (
                <p>Carregando livros...</p>
            )}

            {isError && (
                <p>Erro ao carregar livros: {error.message}</p>
            )}

            {!isLoading && !isError && livros.length === 0 && (

                <p>Nenhum livro cadastrado.</p>

            )}

            {!isLoading && !isError && livros.length > 0 && (

                <table>

                    <thead>

                        <tr>
                            <th>ID</th>
                            <th>Título</th>
                            <th>Autor</th>
                            <th>Ano</th>
                            <th>Ações</th>
                        </tr>

                    </thead>

                    <tbody>

                        {livros.map((livro) => (

                            <tr key={livro.id}>

                                <td>{livro.id}</td>
                                <td>{livro.titulo}</td>
                                <td>{livro.autor}</td>
                                <td>{livro.anoPublicacao}</td>

                                <td>

                                    <button
                                        className="botao-deletar"
                                        onClick={() => excluirLivro(livro.id)}
                                        disabled={excluirMutation.isPending}
                                    >
                                        {excluirMutation.isPending
                                            ? "Excluindo..."
                                            : "Excluir"}
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

            <div className="paginacao">

                <button
                    onClick={() => alterarCampo("paginaAtual", paginaAtual - 1)}
                    disabled={paginaAtual === 0 || isLoading}
                >
                    Anterior
                </button>

                <span>
                    Página {totalPaginas === 0 ? 0 : paginaAtual + 1} de {totalPaginas}
                </span>

                <button
                    onClick={() => alterarCampo("paginaAtual", paginaAtual + 1)}
                    disabled={paginaAtual >= totalPaginas - 1 || isLoading}
                >
                    Próximo
                </button>

            </div>

        </div>

    );

}

export default Livros;
