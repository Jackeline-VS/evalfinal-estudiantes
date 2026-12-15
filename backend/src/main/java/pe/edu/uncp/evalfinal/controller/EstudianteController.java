package pe.edu.uncp.evalfinal.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import pe.edu.uncp.evalfinal.model.Estudiante;
import pe.edu.uncp.evalfinal.repository.EstudianteRepository;

import java.util.List;

@RestController
@RequestMapping("/students")
public class EstudianteController {

    private final EstudianteRepository repo;

    public EstudianteController(EstudianteRepository repo) {
        this.repo = repo;
    }

    // GET /students
    @GetMapping
    public List<Estudiante> listar() {
        return repo.findAll();
    }

    // POST /students
    @PostMapping
    public ResponseEntity<Estudiante> registrar(@Valid @RequestBody Estudiante e) {
        e.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(e));
    }

    // PUT /students/{id}
    @PutMapping("/{id}")
    public Estudiante actualizar(@PathVariable Long id, @Valid @RequestBody Estudiante datos) {
        Estudiante e = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Estudiante no encontrado"));
        e.setCodigo(datos.getCodigo());
        e.setDni(datos.getDni());
        e.setNombres(datos.getNombres());
        e.setApellidos(datos.getApellidos());
        e.setCorreo(datos.getCorreo());
        e.setCarrera(datos.getCarrera());
        return repo.save(e);
    }

    // DELETE /students/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Estudiante no encontrado");
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
