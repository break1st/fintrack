package br.ifmg.fintrack.resources;

import br.ifmg.fintrack.dto.OrcamentoDTO;
import br.ifmg.fintrack.services.OrcamentoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orcamento")
@Tag(name = "Orcamento", description = "Situacao do orcamento por categoria em um mes")
public class OrcamentoController {

    private final OrcamentoService orcamentoService;

    public OrcamentoController(OrcamentoService orcamentoService) {
        this.orcamentoService = orcamentoService;
    }

    @GetMapping
    @Operation(summary = "Orcamento x gasto por categoria de despesa no mes informado (YYYY-MM)")
    public ResponseEntity<OrcamentoDTO> getOrcamento(@RequestParam(required = false) String mes) {
        return ResponseEntity.ok(orcamentoService.consultar(mes));
    }
}
