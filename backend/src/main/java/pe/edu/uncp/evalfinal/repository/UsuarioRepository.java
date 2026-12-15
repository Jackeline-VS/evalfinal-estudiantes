package pe.edu.uncp.evalfinal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.uncp.evalfinal.model.Usuario;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByUsername(String username);
    boolean existsByUsername(String username);
}
