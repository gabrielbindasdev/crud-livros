
function BuscaPorId({
  idBusca,
  setIdBusca,
  buscarLivro,
  livroEncontrado
}) {
  return (
    <div>
      <h2>Buscar livro por ID</h2>

      <input
        type="number"
        placeholder="Digite o ID do livro que deseja buscar"
        value={idBusca}
        onChange={(e) => setIdBusca(e.target.value)}
        min="1"
        required
      />

      <button onClick={() => buscarLivro(idBusca)}>
        Buscar
      </button>

      {livroEncontrado && (
        <div>
          <h3>Livro encontrado:</h3>

          <p>ID: {livroEncontrado.id}</p>
          <p>Título: {livroEncontrado.titulo}</p>
          <p>Autor: {livroEncontrado.autor}</p>
          <p>Ano: {livroEncontrado.anoPublicacao}</p>
        </div>
      )}
    </div>
  );
}

export default BuscaPorId;
