package br.ifmg.fintrack.repositories;

import br.ifmg.fintrack.entities.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
}
