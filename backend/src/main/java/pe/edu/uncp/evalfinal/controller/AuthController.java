package pe.edu.uncp.evalfinal.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import pe.edu.uncp.evalfinal.model.Usuario;
import pe.edu.uncp.evalfinal.repository.UsuarioRepository;
import pe.edu.uncp.evalfinal.security.JwtUtil;

import java.util.Map;

@RestController
public class AuthController {

    public record AuthRequest(@NotBlank String username, @NotBlank String password) {}

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    // POST /register
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthRequest req) {
        if (usuarioRepository.existsByUsername(req.username())) {
            return ResponseEntity.status(409).body(Map.of("error", "El usuario ya existe"));
        }
        Usuario u = new Usuario();
        u.setUsername(req.username());
        u.setPassword(passwordEncoder.encode(req.password()));
        usuarioRepository.save(u);
        return ResponseEntity.status(201).body(Map.of("mensaje", "Usuario registrado correctamente"));
    }

    // POST /login
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthRequest req) {
        return usuarioRepository.findByUsername(req.username())
                .filter(u -> passwordEncoder.matches(req.password(), u.getPassword()))
                .<ResponseEntity<?>>map(u -> ResponseEntity.ok(Map.of(
                        "token", jwtUtil.generarToken(u.getUsername()),
                        "username", u.getUsername())))
                .orElse(ResponseEntity.status(401).body(Map.of("error", "Credenciales incorrectas")));
    }
}
