package react.crud.service;



import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import react.crud.entity.UsuarioEntity;
import react.crud.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioEntity cadastrar(UsuarioEntity usuario) {

        if (usuarioRepository.findByEmail(usuario.getEmail()).isPresent()) {
            throw new RuntimeException("E-mail já cadastrado!");
        }

        return usuarioRepository.save(usuario);
    }

    public UsuarioEntity login(String email, String senha) {

        UsuarioEntity usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado!"));

        if (!usuario.getSenha().equals(senha)) {
            throw new RuntimeException("Senha incorreta!");
        }

        return usuario;
    }
}
