
package react.crud.controller;

import lombok.RequiredArgsConstructor;
import react.crud.entity.UsuarioEntity;
import react.crud.service.UsuarioService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/usuarios")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioService usuarioService;

    @PostMapping("/cadastrar")
    public UsuarioEntity cadastrar(@RequestBody UsuarioEntity usuario) {
        return usuarioService.cadastrar(usuario);
    }

    @PostMapping("/login")
    public UsuarioEntity login(@RequestBody UsuarioEntity usuario) {
        return usuarioService.login(usuario.getEmail(), usuario.getSenha());
    }
}
