package br.ifmg.fintrack.services;

import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.dto.CategoriaValorDTO;
import br.ifmg.fintrack.dto.ComparativoDTO;
import br.ifmg.fintrack.dto.RelatorioDTO;
import br.ifmg.fintrack.dto.TransacaoDTO;
import br.ifmg.fintrack.entities.Categoria;
import br.ifmg.fintrack.entities.Conta;
import br.ifmg.fintrack.entities.Transacao;
import br.ifmg.fintrack.repositories.TransacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class RelatorioService {

    private final TransacaoRepository transacaoRepository;

    public RelatorioService(TransacaoRepository transacaoRepository) {
        this.transacaoRepository = transacaoRepository;
    }

    /**
     * Monta o relatorio consolidado do periodo informado. Quando as datas nao
     * sao informadas, assume o mes atual.
     */
    @Transactional(readOnly = true)
    public RelatorioDTO gerar(LocalDate dataInicio, LocalDate dataFim) {
        LocalDate hoje = LocalDate.now();
        if (dataInicio == null) dataInicio = hoje.withDayOfMonth(1);
        if (dataFim == null) dataFim = hoje;

        List<Transacao> transacoes = transacaoRepository
                .findByDataBetweenOrderByDataDesc(dataInicio, dataFim);

        RelatorioDTO dto = new RelatorioDTO();
        dto.setDataInicio(dataInicio);
        dto.setDataFim(dataFim);
        dto.setTotalReceitas(FinanceUtils.somarPorTipo(transacoes, TipoTransacao.RECEITA));
        dto.setTotalDespesas(FinanceUtils.somarPorTipo(transacoes, TipoTransacao.DESPESA));
        dto.setSaldo(dto.getTotalReceitas().subtract(dto.getTotalDespesas()));

        long dias = ChronoUnit.DAYS.between(dataInicio, dataFim) + 1;
        dto.setMediaDiaria(dias > 0
                ? dto.getTotalDespesas().divide(BigDecimal.valueOf(dias), 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO);

        dto.setPorCategoria(agruparDespesasPorCategoria(transacoes));
        dto.setPorConta(agruparDespesasPorConta(transacoes));
        dto.setMaiorGasto(encontrarMaiorGasto(transacoes));
        dto.setComparativo(compararComPeriodoAnterior(dataInicio, dataFim, dto));
        return dto;
    }

    private List<CategoriaValorDTO> agruparDespesasPorCategoria(List<Transacao> transacoes) {
        Map<Categoria, BigDecimal> mapa = new LinkedHashMap<>();
        for (Transacao t : transacoes) {
            if (t.getTipo() == TipoTransacao.DESPESA && t.getCategoria() != null) {
                mapa.merge(t.getCategoria(), t.getValor(), BigDecimal::add);
            }
        }
        BigDecimal total = mapa.values().stream().reduce(BigDecimal.ZERO, BigDecimal::add);
        List<CategoriaValorDTO> lista = new ArrayList<>();
        mapa.forEach((cat, valor) -> lista.add(new CategoriaValorDTO(
                cat.getId(), cat.getNome(), cat.getCor(), valor, FinanceUtils.percentual(valor, total))));
        lista.sort(Comparator.comparing(CategoriaValorDTO::getValor).reversed());
        return lista;
    }

    private List<CategoriaValorDTO> agruparDespesasPorConta(List<Transacao> transacoes) {
        Map<Conta, BigDecimal> mapa = new LinkedHashMap<>();
        for (Transacao t : transacoes) {
            if (t.getTipo() == TipoTransacao.DESPESA && t.getConta() != null) {
                mapa.merge(t.getConta(), t.getValor(), BigDecimal::add);
            }
        }
        BigDecimal total = mapa.values().stream().reduce(BigDecimal.ZERO, BigDecimal::add);
        List<CategoriaValorDTO> lista = new ArrayList<>();
        mapa.forEach((conta, valor) -> lista.add(new CategoriaValorDTO(
                conta.getId(), conta.getNome(), conta.getCor(), valor, FinanceUtils.percentual(valor, total))));
        lista.sort(Comparator.comparing(CategoriaValorDTO::getValor).reversed());
        return lista;
    }

    private TransacaoDTO encontrarMaiorGasto(List<Transacao> transacoes) {
        return transacoes.stream()
                .filter(t -> t.getTipo() == TipoTransacao.DESPESA)
                .max(Comparator.comparing(Transacao::getValor))
                .map(TransacaoDTO::new)
                .orElse(null);
    }

    /** Compara o periodo atual com o periodo anterior de mesmo tamanho, imediatamente antes. */
    private ComparativoDTO compararComPeriodoAnterior(LocalDate dataInicio, LocalDate dataFim, RelatorioDTO atual) {
        long dias = ChronoUnit.DAYS.between(dataInicio, dataFim);
        LocalDate fimAnterior = dataInicio.minusDays(1);
        LocalDate inicioAnterior = fimAnterior.minusDays(dias);

        List<Transacao> anteriores = transacaoRepository
                .findByDataBetweenOrderByDataDesc(inicioAnterior, fimAnterior);
        BigDecimal receitasAnterior = FinanceUtils.somarPorTipo(anteriores, TipoTransacao.RECEITA);
        BigDecimal despesasAnterior = FinanceUtils.somarPorTipo(anteriores, TipoTransacao.DESPESA);

        return new ComparativoDTO(
                receitasAnterior,
                despesasAnterior,
                variacao(atual.getTotalReceitas(), receitasAnterior),
                variacao(atual.getTotalDespesas(), despesasAnterior));
    }

    /** Variacao percentual entre valor atual e anterior. */
    private BigDecimal variacao(BigDecimal atual, BigDecimal anterior) {
        if (anterior == null || anterior.compareTo(BigDecimal.ZERO) == 0) {
            return BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        }
        return atual.subtract(anterior)
                .multiply(BigDecimal.valueOf(100))
                .divide(anterior, 2, RoundingMode.HALF_UP);
    }
}
