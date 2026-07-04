package br.ifmg.fintrack.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

/** Ponto da serie temporal de receitas x despesas (grafico de linha). */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EvolucaoMensalDTO {

    @Schema(description = "Mes no formato YYYY-MM", example = "2026-07")
    private String mes;

    @Schema(description = "Rotulo amigavel do mes", example = "Jul/26")
    private String label;

    @Schema(description = "Total de receitas do mes")
    private BigDecimal receitas;

    @Schema(description = "Total de despesas do mes")
    private BigDecimal despesas;
}
