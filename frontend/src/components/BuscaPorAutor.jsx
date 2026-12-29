function BuscaPorAutor({
    autorBusca,
    setAutorBusca,
    buscarpeloautor,
    buscouAutor,
    livrosEncontrados
}) {

    return (
        <>

            <h2>Buscar pelo autor</h2>

            <input
                type="text"
                placeholder="Buscar pelo autor"
                value={autorBusca}
                onChange={(e) => setAutorBusca(e.target.value)}
            />

            <button onClick={buscarpeloautor}>
                Buscar
            </button>

            {buscouAutor && (

                livrosEncontrados.length === 0

                    ? <p>Nenhum livro desse autor cadastrado</p>

                    : livrosEncontrados.map((livro) => (

                        <div key={livro.id}>
                            <p>Título: {livro.titulo}</p>
                            <p>Autor: {livro.autor}</p>
                            <p>Ano: {livro.anoPublicacao}</p>
                            <hr />
                        </div>

                    ))

            )}
        </>
    );
}

export default BuscaPorAutor;