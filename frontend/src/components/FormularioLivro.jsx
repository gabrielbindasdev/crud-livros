

function FormularioLivro({
    titulo,
    setTitulo,
    autor,
    setAutor,
    anoPublicacao,
    setAnoPublicacao,
    idEdicao,
    cadastrarLivro,
    atualizarLivro
}) {

    return (
        <form className="formulario-livro" 
        onSubmit={idEdicao == null ? cadastrarLivro : atualizarLivro}>

            <h2>
                {idEdicao == null ? "Cadastrar Livro" : "Editar Livro"}
            </h2>

            <input
                type="text"
                placeholder="Título"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
            />

            <input
                type="text"
                placeholder="Autor"
                value={autor}
                onChange={(e) => setAutor(e.target.value)}
            />

            <input
                type="number"
                placeholder="Ano de publicação"
                min="1"
                max="2027"
                value={anoPublicacao}
                onChange={(e) => setAnoPublicacao(e.target.value)}
            />

            <button type="submit">
                {idEdicao == null ? "Cadastrar" : "Salvar alterações"}
            </button>

        </form>
    );
}

export default FormularioLivro;
