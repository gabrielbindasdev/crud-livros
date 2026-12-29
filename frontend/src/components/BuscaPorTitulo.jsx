
function BuscaPorTitulo({
    tituloBusca,
    setTituloBusca,
    buscarpelotitulo,
    buscouPeloTitulo,
    livrosEncontradosPeloTitulo
}) {
    return (
        <div>
            <h2>Buscar pelo título</h2>

            <input
                type="text"
                placeholder="Buscar pelo título"
                value={tituloBusca}
                onChange={(e) => setTituloBusca(e.target.value)}
            />

            <button onClick={buscarpelotitulo}>
                Buscar
            </button>

            {buscouPeloTitulo && (
                livrosEncontradosPeloTitulo.length === 0
                    ? <p>Nenhum livro com esse título.</p>
                    : livrosEncontradosPeloTitulo.map((livro) => (
                        <div key={livro.id}>
                            <p>ID: {livro.id}</p>
                            <p>Título: {livro.titulo}</p>
                            <p>Autor: {livro.autor}</p>
                            <p>Ano: {livro.anoPublicacao}</p>
                            <hr />
                        </div>
                    ))
            )}
        </div>
    );
}

export default BuscaPorTitulo;
