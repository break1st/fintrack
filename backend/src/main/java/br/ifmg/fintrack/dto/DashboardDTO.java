package br.ifmg.fintrack.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/** Resumo consolidado exibido no Dashboard. */
@Getter
@Setter
@NoArgsConstructor
public class DashboardDTO {

    @Schema(description = "Mes de referencia (YYYY-MM)")
    private String mes;

    @Schema(description = "Saldo total somando o saldo atual de todas as contas")
    private BigDecimal saldoTotal;

    @Schema(description = "Receitas do mes de referencia")
    private BigDecimal receitasMes;

    @Schema(description = "Despesas do mes de referencia")
    private BigDecimal despesasMes;

    @Schema(description = "Resultado do mes (receitas - despesas)")
    private BigDecimal saldoMes;

    @Schema(description = "Despesas agrupadas por categoria (grafico de pizza)")
    private List<CategoriaValorDTO> despesasPorCategoria = new ArrayList<>();

    @Schema(description = "Evolucao mensal de receitas x despesas (grafico de linha)")
    private List<EvolucaoMensalDTO> evolucaoMensal = new ArrayList<>();

    @Schema(description = "Ultimas transacoes cadastradas")
    private List<TransacaoDTO> ultimasTransacoes = new ArrayList<>();
}
