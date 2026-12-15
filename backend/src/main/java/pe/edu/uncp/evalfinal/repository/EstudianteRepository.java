package pe.edu.uncp.evalfinal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.uncp.evalfinal.model.Estudiante;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
}
