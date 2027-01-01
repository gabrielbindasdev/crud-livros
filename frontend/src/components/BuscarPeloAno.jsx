
function BuscarPeloAno({
    anoBusca,
    setAnoBusca,
    buscarpeloano,
    buscouAno,
    livrosEncontradosPeloAno
}) {

    return (
        <div>
            <h2>Buscar pelo ano</h2>

            <input
                type="number"
                placeholder="Buscar pelo ano"
                min="1"
                 max="2027"
                value={anoBusca}
                onChange={(e) => setAnoBusca(e.target.value)}
            />

            <button onClick={buscarpeloano}>
                Buscar
            </button>

            {buscouAno && (
                livrosEncontradosPeloAno.length === 0
                    ? <p>Nenhum livro encontrado nesse ano.</p>
                    : livrosEncontradosPeloAno.map((livro) => (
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

export default BuscarPeloAno;
