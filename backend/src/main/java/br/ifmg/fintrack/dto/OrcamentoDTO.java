package br.ifmg.fintrack.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/** Visao geral do orcamento do mes, com o total orcado x total gasto. */
@Getter
@Setter
@NoArgsConstructor
public class OrcamentoDTO {

    @Schema(description = "Mes de referencia (YYYY-MM)")
    private String mes;

    @Schema(description = "Soma dos orcamentos das categorias de despesa")
    private BigDecimal totalOrcado;

    @Schema(description = "Soma do que ja foi gasto no mes")
    private BigDecimal totalGasto;

    @Schema(description = "Percentual total utilizado")
    private BigDecimal percentualTotal;

    @Schema(description = "Situacao de cada categoria de despesa")
    private List<OrcamentoItemDTO> itens = new ArrayList<>();
}
