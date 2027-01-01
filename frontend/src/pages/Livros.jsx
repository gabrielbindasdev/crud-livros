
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
    idBuscaEdicao: "",

    autorBusca: "",
    anoBusca: "",
    tituloBusca: "",

    paginaAtual: 0
};



function reducer(estado, acao) {

    switch (acao.type) {

        case "ALTERAR_CAMPO":
            return {
                ...estado,
                [acao.campo]: acao.valor
            };

        case "PREPARAR_EDICAO":
            return {
                ...estado,
                titulo: acao.livro.titulo,
                autor: acao.livro.autor,
                anoPublicacao: acao.livro.anoPublicacao,
                idEdicao: acao.livro.id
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
        idBuscaEdicao,

        autorBusca,
        anoBusca,
        tituloBusca,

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
        isLoading: carregandoPagina,
        isError: erroPagina,
        error: erroDaPagina
    } = useQuery({

        queryKey: ["livros", paginaAtual],

        queryFn: async ({ queryKey }) => {
            const pagina = queryKey[1];

        const resposta = await axios.get(
        "http://localhost:8080/livros/page",
        {
            params: {
                page: pagina,
                size: 5
            }
        }
    );

    return resposta.data;
    }
    });


    const livros = paginaLivros?.content ?? [];

    const totalLivros = paginaLivros?.totalElements ?? 0;

    const totalPaginas = paginaLivros?.totalPages ?? 0;


    const {
        data: livroEncontrado,
        isLoading: carregandoId,
        isError: erroId,
        error: erroDaBuscaId,
        refetch: refazerBuscaId
    } = useQuery({

        queryKey: ["livro", "id", idBusca],

        queryFn: async ({ queryKey }) => {

            const id = queryKey[2];

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarporid/${id}`
            );

            return resposta.data;
        },

        enabled: false
    });


    const {
        isError: erroBuscaEdicao,
        error: erroDaBuscaEdicao,
        refetch: refazerBuscaEdicao
    } = useQuery({

        queryKey: ["livro", "editar", idBuscaEdicao],

        queryFn: async ({ queryKey }) => {

            const id = queryKey[2];

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarporid/${id}`
            );

            return resposta.data;
        },

        enabled: false
    });


    const {
        data: livrosEncontrados,
        isLoading: carregandoAutor,
        isError: erroAutor,
        error: erroDaBuscaAutor,
        isSuccess: buscouAutor,
        refetch: refazerBuscaAutor
    } = useQuery({

        queryKey: ["livros", "autor", autorBusca],

        queryFn: async ({ queryKey }) => {

            const autor = queryKey[2];

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarpeloautor/${autor}`
            );

            return resposta.data;
        },

        enabled: false
    });


    const {
        data: livrosEncontradosPeloAno,
        isLoading: carregandoAno,
        isError: erroAno,
        error: erroDaBuscaAno,
        isSuccess: buscouAno,
        refetch: refazerBuscaAno
    } = useQuery({

        queryKey: ["livros", "ano", anoBusca],

        queryFn: async ({ queryKey }) => {

            const ano = queryKey[2];

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarpeloano/${ano}`
            );

            return resposta.data;
        },

        enabled: false
    });



    const {
        data: livrosEncontradosPeloTitulo,
        isLoading: carregandoTitulo,
        isError: erroTitulo,
        error: erroDaBuscaTitulo,
        isSuccess: buscouPeloTitulo,
        refetch: refazerBuscaTitulo
    } = useQuery({

        queryKey: ["livros", "titulo", tituloBusca],

        queryFn: async ({ queryKey }) => {

            const titulo = queryKey[2];

            const resposta = await axios.get(
                `http://localhost:8080/livros/buscarpelotitulo/${titulo}`
            );

            return resposta.data;
        },

        enabled: false
    });


    async function buscarlivroporid() {

        await refazerBuscaId();

    }


    async function buscarlivroporidparaatualizar() {

        const resultado = await refazerBuscaEdicao();

        if (resultado.isError) {

            alert("Esse ID de livro não existe");

            return;
        }

        if (resultado.data) {

            dispatch({
                type: "PREPARAR_EDICAO",
                livro: resultado.data
            });

        }

    }


    async function buscarpeloautor() {

        await refazerBuscaAutor();

    }


    async function buscarpeloano() {

        await refazerBuscaAno();

    }


    async function buscarpelotitulo() {

        await refazerBuscaTitulo();

    }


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

    function excluirLivro(id) {

        const confirmar = window.confirm(
            "Tem certeza que deseja excluir este livro?"
        );

        if (!confirmar) {
            return;
        }

        excluirMutation.mutate(id);

    }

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
                livroEncontrado={livroEncontrado ?? null}
            />

            {carregandoId && (
                <p>Buscando livro...</p>
            )}

            {erroId && (
                <p>Erro ao buscar livro: {erroDaBuscaId.message}</p>
            )}


            <h2>Buscar livro para editar</h2>

            <input
                type="number"
                placeholder="Digite o ID do livro"
                min="1"
                max="2027"
                value={idBuscaEdicao}
                onChange={(e) => setIdBuscaEdicao(e.target.value)}
            />

            <button
                onClick={buscarlivroporidparaatualizar}
            >
                Buscar livro
            </button>

            {erroBuscaEdicao && (
                <p>Erro ao buscar livro: {erroDaBuscaEdicao.message}</p>
            )}


            <BuscaPorAutor
                autorBusca={autorBusca}
                setAutorBusca={setAutorBusca}
                buscarpeloautor={buscarpeloautor}
                buscouAutor={buscouAutor}
                livrosEncontrados={livrosEncontrados ?? []}
            />

            {carregandoAutor && (
                <p>Buscando por autor...</p>
            )}

            {erroAutor && (
                <p>Erro ao buscar por autor: {erroDaBuscaAutor.message}</p>
            )}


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
                livrosEncontradosPeloAno={livrosEncontradosPeloAno ?? []}
            />

            {carregandoAno && (
                <p>Buscando por ano...</p>
            )}

            {erroAno && (
                <p>Erro ao buscar por ano: {erroDaBuscaAno.message}</p>
            )}


            <BuscaPorTitulo
                tituloBusca={tituloBusca}
                setTituloBusca={setTituloBusca}
                buscarpelotitulo={buscarpelotitulo}
                buscouPeloTitulo={buscouPeloTitulo}
                livrosEncontradosPeloTitulo={livrosEncontradosPeloTitulo ?? []}
            />

            {carregandoTitulo && (
                <p>Buscando por título...</p>
            )}

            {erroTitulo && (
                <p>Erro ao buscar por título: {erroDaBuscaTitulo.message}</p>
            )}


            <h2>Livros cadastrados</h2>

            {carregandoPagina && (
                <p>Carregando livros...</p>
            )}

            {erroPagina && (
                <p>Erro ao carregar livros: {erroDaPagina.message}</p>
            )}

            {!carregandoPagina && !erroPagina && livros.length === 0 && (

                <p>Nenhum livro cadastrado.</p>

            )}

            {!carregandoPagina && !erroPagina && livros.length > 0 && (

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
                    disabled={paginaAtual === 0 || carregandoPagina}
                >
                    Anterior
                </button>

                <span>
                    Página {totalPaginas === 0 ? 0 : paginaAtual + 1} de {totalPaginas}
                </span>

                <button
                    onClick={() => alterarCampo("paginaAtual", paginaAtual + 1)}
                    disabled={paginaAtual >= totalPaginas - 1 || carregandoPagina}
                >
                    Próximo
                </button>

            </div>

        </div>

    );

}

export default Livros;
