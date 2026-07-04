package br.ifmg.fintrack.dto;

import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.entities.Transacao;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class TransacaoDTO {

    @Schema(description = "Identificador da transacao")
    private Long id;

    @Schema(description = "Descricao da transacao", example = "Almoco no restaurante")
    @NotBlank(message = "A descricao e obrigatoria")
    private String descricao;

    @Schema(description = "Valor da transacao", example = "45.90")
    @NotNull(message = "O valor e obrigatorio")
    @Positive(message = "O valor deve ser positivo")
    private BigDecimal valor;

    @Schema(description = "Data da transacao", example = "2026-07-03")
    @NotNull(message = "A data e obrigatoria")
    private LocalDate data;

    @Schema(description = "Tipo da transacao", example = "DESPESA")
    @NotNull(message = "O tipo e obrigatorio")
    private TipoTransacao tipo;

    @Schema(description = "Id da conta associada")
    @NotNull(message = "A conta e obrigatoria")
    private Long contaId;

    @Schema(description = "Id da categoria associada")
    @NotNull(message = "A categoria e obrigatoria")
    private Long categoriaId;

    // ----- Campos derivados para exibicao (nao vem no request) -----
    @Schema(description = "Nome da conta (somente leitura)")
    private String contaNome;

    @Schema(description = "Nome da categoria (somente leitura)")
    private String categoriaNome;

    @Schema(description = "Cor da categoria (somente leitura)")
    private String categoriaCor;

    @Schema(description = "Icone da categoria (somente leitura)")
    private String categoriaIcone;

    public TransacaoDTO(Transacao entity) {
        this.id = entity.getId();
        this.descricao = entity.getDescricao();
        this.valor = entity.getValor();
        this.data = entity.getData();
        this.tipo = entity.getTipo();
        if (entity.getConta() != null) {
            this.contaId = entity.getConta().getId();
            this.contaNome = entity.getConta().getNome();
        }
        if (entity.getCategoria() != null) {
            this.categoriaId = entity.getCategoria().getId();
            this.categoriaNome = entity.getCategoria().getNome();
            this.categoriaCor = entity.getCategoria().getCor();
            this.categoriaIcone = entity.getCategoria().getIcone();
        }
    }
}
