package react.crud.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import react.crud.entity.LivroEntity;
import react.crud.repository.LivroRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LivroService {

    private final LivroRepository livroRepository;

    // CADASTRAR
    public LivroEntity cadastrar(LivroEntity livro) {
        return livroRepository.save(livro);
    }

    // LISTAR TODOS
    public List<LivroEntity> listarTodos() {
        return livroRepository.findAll();
    }

    // BUSCAR POR ID
    public LivroEntity buscarPorId(Integer id) {
        return livroRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Livro não encontrado"));
    }

    // ATUALIZAR
    public LivroEntity atualizar(Integer id, LivroEntity dados) {

        LivroEntity livro = buscarPorId(id);

        livro.setTitulo(dados.getTitulo());
        livro.setAutor(dados.getAutor());
        livro.setAnoPublicacao(dados.getAnoPublicacao());

        return livroRepository.save(livro);
    }

    // EXCLUIR
    public void excluir(Integer id) {

        LivroEntity livro = buscarPorId(id);

        livroRepository.delete(livro);
    }

    public List<LivroEntity> buscarpeloano(Integer anoPublicacao){
        return livroRepository.findByAnoPublicacao(anoPublicacao);
    }

    public List<LivroEntity> buscarpeloAutor(String autor){
        return livroRepository.findByAutorContainingIgnoreCase(autor);
    }

    public List<LivroEntity> bsucarpelotitulo(String titulo){
        return livroRepository.findByTituloContainingIgnoreCase(titulo);
    }

    public Page<LivroEntity> buscarporpage(Pageable pageable){
        return livroRepository.findAll(pageable);
    }
}