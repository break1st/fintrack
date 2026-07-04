package br.ifmg.fintrack.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

/** Situacao do orcamento de uma categoria de despesa em um mes. */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrcamentoItemDTO {

    @Schema(description = "Id da categoria")
    private Long categoriaId;

    @Schema(description = "Nome da categoria")
    private String categoriaNome;

    @Schema(description = "Cor da categoria")
    private String cor;

    @Schema(description = "Icone da categoria")
    private String icone;

    @Schema(description = "Orcamento mensal planejado (pode ser nulo)")
    private BigDecimal orcamentoMensal;

    @Schema(description = "Valor ja gasto no mes")
    private BigDecimal gasto;

    @Schema(description = "Percentual utilizado do orcamento (0-100+)")
    private BigDecimal percentual;
}
