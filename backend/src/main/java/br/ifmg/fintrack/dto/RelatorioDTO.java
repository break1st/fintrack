package br.ifmg.fintrack.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/** Relatorio consolidado de um periodo, com comparativo ao periodo anterior. */
@Getter
@Setter
@NoArgsConstructor
public class RelatorioDTO {

    @Schema(description = "Inicio do periodo")
    private LocalDate dataInicio;

    @Schema(description = "Fim do periodo")
    private LocalDate dataFim;

    @Schema(description = "Total de receitas no periodo")
    private BigDecimal totalReceitas;

    @Schema(description = "Total de despesas no periodo")
    private BigDecimal totalDespesas;

    @Schema(description = "Saldo do periodo (receitas - despesas)")
    private BigDecimal saldo;

    @Schema(description = "Media diaria de despesas no periodo")
    private BigDecimal mediaDiaria;

    @Schema(description = "Despesas agrupadas por categoria (ranking)")
    private List<CategoriaValorDTO> porCategoria = new ArrayList<>();

    @Schema(description = "Movimentacao agrupada por conta")
    private List<CategoriaValorDTO> porConta = new ArrayList<>();

    @Schema(description = "Transacao de maior valor no periodo")
    private TransacaoDTO maiorGasto;

    @Schema(description = "Comparativo com o periodo anterior de mesmo tamanho")
    private ComparativoDTO comparativo;
}
