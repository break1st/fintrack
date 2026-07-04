package br.ifmg.fintrack.entities;

import br.ifmg.fintrack.constants.TipoCategoria;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "tb_categoria")
@Getter
@Setter
@NoArgsConstructor
public class Categoria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;

    @Enumerated(EnumType.STRING)
    private TipoCategoria tipo;

    /** Cor em hexadecimal usada na UI. */
    private String cor;

    /** Nome do icone (lucide-react) exibido no front. */
    private String icone;

    /** Limite de gasto planejado no mes (opcional; apenas para categorias de DESPESA). */
    @Column(precision = 15, scale = 2)
    private BigDecimal orcamentoMensal;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    @OneToMany(mappedBy = "categoria", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Transacao> transacoes = new ArrayList<>();

    public Categoria(Long id, String nome, TipoCategoria tipo, String cor, String icone, BigDecimal orcamentoMensal) {
        this.id = id;
        this.nome = nome;
        this.tipo = tipo;
        this.cor = cor;
        this.icone = icone;
        this.orcamentoMensal = orcamentoMensal;
    }

    public void addTransacao(Transacao transacao) {
        transacao.setCategoria(this);
        this.transacoes.add(transacao);
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        Categoria categoria = (Categoria) o;
        return Objects.equals(id, categoria.id);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(id);
    }
}
