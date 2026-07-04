package br.ifmg.fintrack.dto;

import br.ifmg.fintrack.constants.TipoCategoria;
import br.ifmg.fintrack.entities.Categoria;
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
public class CategoriaDTO {

    @Schema(description = "Identificador da categoria")
    private Long id;

    @Schema(description = "Nome da categoria", example = "Alimentacao")
    @NotBlank(message = "O nome e obrigatorio")
    private String nome;

    @Schema(description = "Tipo da categoria", example = "DESPESA")
    @NotNull(message = "O tipo e obrigatorio")
    private TipoCategoria tipo;

    @Schema(description = "Cor em hexadecimal para exibicao", example = "#F23333")
    @NotBlank(message = "A cor e obrigatoria")
    private String cor;

    @Schema(description = "Nome do icone (lucide-react)", example = "utensils")
    @NotBlank(message = "O icone e obrigatorio")
    private String icone;

    @Schema(description = "Orcamento mensal planejado (opcional, apenas DESPESA)", example = "800.00")
    private BigDecimal orcamentoMensal;

    public CategoriaDTO(Categoria entity) {
        this.id = entity.getId();
        this.nome = entity.getNome();
        this.tipo = entity.getTipo();
        this.cor = entity.getCor();
        this.icone = entity.getIcone();
        this.orcamentoMensal = entity.getOrcamentoMensal();
    }
}
