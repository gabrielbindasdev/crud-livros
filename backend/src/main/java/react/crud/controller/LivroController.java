
package react.crud.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;
import react.crud.entity.LivroEntity;
import react.crud.service.LivroService;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/livros")
@RequiredArgsConstructor
public class LivroController {

    private final LivroService livroService;

    // CADASTRAR
    @PostMapping
    public LivroEntity cadastrar(@RequestBody LivroEntity livro) {
        return livroService.cadastrar(livro);
    }

    // LISTAR TODOS
    @GetMapping
    public List<LivroEntity> listarTodos() {
        return livroService.listarTodos();
    }

    // BUSCAR POR ID
    @GetMapping("/buscarporid/{id}")
    public LivroEntity buscarPorId(@PathVariable Integer id) {
        return livroService.buscarPorId(id);
    }

    // BUSCAR PELO AUTOR
    @GetMapping("/buscarpeloautor/{autor}")
    public List<LivroEntity> buscarPeloAutor(@PathVariable String autor) {
        return livroService.buscarpeloAutor(autor);
    }

    @GetMapping("/buscarpelotitulo/{titulo}")
    public List<LivroEntity> buscarpelotituloo(@PathVariable String titulo) {
        return livroService.bsucarpelotitulo(titulo);
    }

    // BUSCAR PELO ANO
    @GetMapping("/buscarpeloano/{anoPublicacao}")
    public List<LivroEntity> peloano(
            @PathVariable Integer anoPublicacao) {
        return livroService.buscarpeloano(anoPublicacao);
    }

    // ATUALIZAR
    @PutMapping("/{id}")
    public LivroEntity atualizar(
            @PathVariable Integer id,
            @RequestBody LivroEntity livro) {
        return livroService.atualizar(id, livro);
    }

    // EXCLUIR
    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Integer id) {
        livroService.excluir(id);
    }

    @GetMapping("/page")
    public Page<LivroEntity> buscarporpage(Pageable pageable) {
        return livroService.buscarporpage(pageable);
    }
}

