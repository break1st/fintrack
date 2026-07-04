package br.ifmg.fintrack.dto;

import br.ifmg.fintrack.constants.TipoConta;
import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.entities.Conta;
import br.ifmg.fintrack.entities.Transacao;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
public class ContaDTO {

    @Schema(description = "Identificador da conta")
    private Long id;

    @Schema(description = "Nome da conta", example = "Nubank")
    @NotBlank(message = "O nome e obrigatorio")
    private String nome;

    @Schema(description = "Tipo da conta", example = "CORRENTE")
    @NotNull(message = "O tipo e obrigatorio")
    private TipoConta tipo;

    @Schema(description = "Saldo inicial da conta", example = "1500.00")
    @NotNull(message = "O saldo inicial e obrigatorio")
    private BigDecimal saldoInicial;

    @Schema(description = "Cor em hexadecimal para exibicao", example = "#338BF2")
    @NotBlank(message = "A cor e obrigatoria")
    private String cor;

    @Schema(description = "Saldo atual (inicial + receitas - despesas), calculado no back")
    private BigDecimal saldoAtual;

    public ContaDTO(Conta entity) {
        this.id = entity.getId();
        this.nome = entity.getNome();
        this.tipo = entity.getTipo();
        this.saldoInicial = entity.getSaldoInicial();
        this.cor = entity.getCor();
        this.saldoAtual = calcularSaldoAtual(entity);
    }

    /** Saldo atual = saldo inicial + somatorio de receitas - somatorio de despesas. */
    private BigDecimal calcularSaldoAtual(Conta entity) {
        BigDecimal saldo = entity.getSaldoInicial() != null ? entity.getSaldoInicial() : BigDecimal.ZERO;
        for (Transacao t : entity.getTransacoes()) {
            if (t.getTipo() == TipoTransacao.RECEITA) {
                saldo = saldo.add(t.getValor());
            } else {
                saldo = saldo.subtract(t.getValor());
            }
        }
        return saldo;
    }
}
