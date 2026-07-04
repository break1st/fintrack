package br.ifmg.fintrack.services;

import br.ifmg.fintrack.constants.TipoCategoria;
import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.dto.OrcamentoDTO;
import br.ifmg.fintrack.dto.OrcamentoItemDTO;
import br.ifmg.fintrack.entities.Categoria;
import br.ifmg.fintrack.entities.Transacao;
import br.ifmg.fintrack.repositories.CategoriaRepository;
import br.ifmg.fintrack.repositories.TransacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@Service
public class OrcamentoService {

    private final CategoriaRepository categoriaRepository;
    private final TransacaoRepository transacaoRepository;

    public OrcamentoService(CategoriaRepository categoriaRepository, TransacaoRepository transacaoRepository) {
        this.categoriaRepository = categoriaRepository;
        this.transacaoRepository = transacaoRepository;
    }

    /**
     * Para cada categoria de DESPESA, calcula quanto foi gasto no mes e o percentual
     * utilizado em relacao ao orcamento planejado.
     */
    @Transactional(readOnly = true)
    public OrcamentoDTO consultar(String mes) {
        YearMonth referencia = FinanceUtils.parseMesOuAtual(mes);
        LocalDate inicio = referencia.atDay(1);
        LocalDate fim = referencia.atEndOfMonth();

        List<Transacao> transacoesMes = transacaoRepository.findByDataBetweenOrderByDataDesc(inicio, fim);
        List<Categoria> categorias = categoriaRepository.findByTipo(TipoCategoria.DESPESA);

        OrcamentoDTO dto = new OrcamentoDTO();
        dto.setMes(referencia.toString());

        BigDecimal totalOrcado = BigDecimal.ZERO;
        BigDecimal totalGasto = BigDecimal.ZERO;

        for (Categoria categoria : categorias) {
            BigDecimal gasto = gastoDaCategoria(transacoesMes, categoria);
            BigDecimal orcamento = categoria.getOrcamentoMensal();

            dto.getItens().add(new OrcamentoItemDTO(
                    categoria.getId(),
                    categoria.getNome(),
                    categoria.getCor(),
                    categoria.getIcone(),
                    orcamento,
                    gasto,
                    FinanceUtils.percentual(gasto, orcamento)));

            if (orcamento != null) {
                totalOrcado = totalOrcado.add(orcamento);
            }
            totalGasto = totalGasto.add(gasto);
        }

        // Categorias com orcamento definido aparecem primeiro; depois por maior gasto.
        dto.getItens().sort((a, b) -> {
            boolean aTem = a.getOrcamentoMensal() != null;
            boolean bTem = b.getOrcamentoMensal() != null;
            if (aTem != bTem) return aTem ? -1 : 1;
            return b.getGasto().compareTo(a.getGasto());
        });

        dto.setTotalOrcado(totalOrcado);
        dto.setTotalGasto(totalGasto);
        dto.setPercentualTotal(FinanceUtils.percentual(totalGasto, totalOrcado));
        return dto;
    }

    private BigDecimal gastoDaCategoria(List<Transacao> transacoes, Categoria categoria) {
        return transacoes.stream()
                .filter(t -> t.getTipo() == TipoTransacao.DESPESA)
                .filter(t -> t.getCategoria() != null && t.getCategoria().getId().equals(categoria.getId()))
                .map(Transacao::getValor)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
