package br.ifmg.fintrack.resources;

import br.ifmg.fintrack.dto.ContaDTO;
import br.ifmg.fintrack.services.ContaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/contas")
@Tag(name = "Contas", description = "Gerenciamento das contas financeiras")
public class ContaController {

    private final ContaService contaService;

    public ContaController(ContaService contaService) {
        this.contaService = contaService;
    }

    @GetMapping
    @Operation(summary = "Lista todas as contas com o saldo atual calculado")
    public ResponseEntity<List<ContaDTO>> findAll() {
        return ResponseEntity.ok(contaService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Busca uma conta pelo id")
    public ResponseEntity<ContaDTO> findById(@PathVariable Long id) {
        return ResponseEntity.ok(contaService.findById(id));
    }

    @PostMapping
    @Operation(summary = "Cria uma nova conta")
    public ResponseEntity<ContaDTO> insert(@Valid @RequestBody ContaDTO dto) {
        ContaDTO created = contaService.insert(dto);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.getId())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualiza uma conta existente")
    public ResponseEntity<ContaDTO> update(@PathVariable Long id, @Valid @RequestBody ContaDTO dto) {
        return ResponseEntity.ok(contaService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Remove uma conta")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        contaService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
