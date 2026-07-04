package br.ifmg.fintrack.resources;

import br.ifmg.fintrack.constants.TipoCategoria;
import br.ifmg.fintrack.dto.CategoriaDTO;
import br.ifmg.fintrack.services.CategoriaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.math.BigDecimal;
import java.net.URI;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categorias")
@Tag(name = "Categorias", description = "Gerenciamento das categorias de receita e despesa")
public class CategoriaController {

    private final CategoriaService categoriaService;

    public CategoriaController(CategoriaService categoriaService) {
        this.categoriaService = categoriaService;
    }

    @GetMapping
    @Operation(summary = "Lista as categorias, opcionalmente filtrando por tipo (RECEITA/DESPESA)")
    public ResponseEntity<List<CategoriaDTO>> findAll(@RequestParam(required = false) TipoCategoria tipo) {
        return ResponseEntity.ok(categoriaService.findAll(tipo));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Busca uma categoria pelo id")
    public ResponseEntity<CategoriaDTO> findById(@PathVariable Long id) {
        return ResponseEntity.ok(categoriaService.findById(id));
    }

    @PostMapping
    @Operation(summary = "Cria uma nova categoria")
    public ResponseEntity<CategoriaDTO> insert(@Valid @RequestBody CategoriaDTO dto) {
        CategoriaDTO created = categoriaService.insert(dto);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.getId())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualiza uma categoria existente")
    public ResponseEntity<CategoriaDTO> update(@PathVariable Long id, @Valid @RequestBody CategoriaDTO dto) {
        return ResponseEntity.ok(categoriaService.update(id, dto));
    }

    @PatchMapping("/{id}/orcamento")
    @Operation(summary = "Atualiza somente o orcamento mensal (sliders da tela de Orcamento)")
    public ResponseEntity<CategoriaDTO> atualizarOrcamento(@PathVariable Long id,
                                                           @RequestBody Map<String, BigDecimal> body) {
        return ResponseEntity.ok(categoriaService.atualizarOrcamento(id, body.get("orcamentoMensal")));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Remove uma categoria")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        categoriaService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
