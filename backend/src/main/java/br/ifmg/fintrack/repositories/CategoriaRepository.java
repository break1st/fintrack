package br.ifmg.fintrack.repositories;

import br.ifmg.fintrack.constants.TipoCategoria;
import br.ifmg.fintrack.entities.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {

    List<Categoria> findByTipo(TipoCategoria tipo);
}
