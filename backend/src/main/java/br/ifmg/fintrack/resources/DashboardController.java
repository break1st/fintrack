package br.ifmg.fintrack.resources;

import br.ifmg.fintrack.dto.DashboardDTO;
import br.ifmg.fintrack.services.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@Tag(name = "Dashboard", description = "Indicadores consolidados para o painel inicial")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    @Operation(summary = "Retorna saldo total, receitas/despesas do mes, pizza por categoria e evolucao mensal")
    public ResponseEntity<DashboardDTO> getDashboard(@RequestParam(required = false) String mes) {
        return ResponseEntity.ok(dashboardService.montar(mes));
    }
}
