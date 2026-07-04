package br.ifmg.fintrack.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

/** Comparacao de receitas/despesas com o periodo anterior (variacao percentual). */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ComparativoDTO {

    @Schema(description = "Receitas no periodo anterior")
    private BigDecimal receitasAnterior;

    @Schema(description = "Despesas no periodo anterior")
    private BigDecimal despesasAnterior;

    @Schema(description = "Variacao percentual das receitas (%)")
    private BigDecimal variacaoReceitas;

    @Schema(description = "Variacao percentual das despesas (%)")
    private BigDecimal variacaoDespesas;
}
