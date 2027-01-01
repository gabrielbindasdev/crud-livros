package react.crud.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import react.crud.entity.LivroEntity;

import java.util.List;

public interface LivroRepository extends JpaRepository<LivroEntity, Integer> {

    List<LivroEntity> findByAnoPublicacao(Integer anoPublicacao);

    List<LivroEntity> findByAutorContainingIgnoreCase(String autor);

    List<LivroEntity> findByTituloContainingIgnoreCase(String titulo);
}