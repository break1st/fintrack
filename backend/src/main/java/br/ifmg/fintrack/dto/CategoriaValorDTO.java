package br.ifmg.fintrack.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

/**
 * Par nome/valor usado nos agrupamentos analiticos (despesas por categoria,
 * totais por conta, etc.). Inclui cor para os graficos.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CategoriaValorDTO {

    @Schema(description = "Id do agrupamento (categoria ou conta)")
    private Long id;

    @Schema(description = "Rotulo exibido (nome da categoria/conta)")
    private String nome;

    @Schema(description = "Cor em hexadecimal para o grafico")
    private String cor;

    @Schema(description = "Valor somado no periodo")
    private BigDecimal valor;

    @Schema(description = "Percentual em relacao ao total do agrupamento")
    private BigDecimal percentual;
}
