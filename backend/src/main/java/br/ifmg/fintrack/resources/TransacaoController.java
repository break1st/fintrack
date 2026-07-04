package br.ifmg.fintrack.resources;

import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.dto.TransacaoDTO;
import br.ifmg.fintrack.services.TransacaoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/transacoes")
@Tag(name = "Transacoes", description = "Lancamentos financeiros com filtros por periodo, conta, categoria e tipo")
public class TransacaoController {

    private final TransacaoService transacaoService;

    public TransacaoController(TransacaoService transacaoService) {
        this.transacaoService = transacaoService;
    }

    @GetMapping
    @Operation(summary = "Lista transacoes com filtros opcionais")
    public ResponseEntity<List<TransacaoDTO>> findAll(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataInicio,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataFim,
            @RequestParam(required = false) Long contaId,
            @RequestParam(required = false) Long categoriaId,
            @RequestParam(required = false) TipoTransacao tipo) {
        return ResponseEntity.ok(transacaoService.findAll(dataInicio, dataFim, contaId, categoriaId, tipo));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Busca uma transacao pelo id")
    public ResponseEntity<TransacaoDTO> findById(@PathVariable Long id) {
        return ResponseEntity.ok(transacaoService.findById(id));
    }

    @PostMapping
    @Operation(summary = "Cria uma nova transacao")
    public ResponseEntity<TransacaoDTO> insert(@Valid @RequestBody TransacaoDTO dto) {
        TransacaoDTO created = transacaoService.insert(dto);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.getId())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualiza uma transacao existente")
    public ResponseEntity<TransacaoDTO> update(@PathVariable Long id, @Valid @RequestBody TransacaoDTO dto) {
        return ResponseEntity.ok(transacaoService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Remove uma transacao")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        transacaoService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
