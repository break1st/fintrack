package br.ifmg.fintrack.services;

import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.dto.CategoriaValorDTO;
import br.ifmg.fintrack.dto.ContaDTO;
import br.ifmg.fintrack.dto.DashboardDTO;
import br.ifmg.fintrack.dto.EvolucaoMensalDTO;
import br.ifmg.fintrack.dto.TransacaoDTO;
import br.ifmg.fintrack.entities.Categoria;
import br.ifmg.fintrack.entities.Transacao;
import br.ifmg.fintrack.repositories.ContaRepository;
import br.ifmg.fintrack.repositories.TransacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {

    /** Quantidade de meses exibidos no grafico de evolucao. */
    private static final int MESES_EVOLUCAO = 6;

    private final TransacaoRepository transacaoRepository;
    private final ContaRepository contaRepository;

    public DashboardService(TransacaoRepository transacaoRepository, ContaRepository contaRepository) {
        this.transacaoRepository = transacaoRepository;
        this.contaRepository = contaRepository;
    }

    @Transactional(readOnly = true)
    public DashboardDTO montar(String mes) {
        YearMonth referencia = FinanceUtils.parseMesOuAtual(mes);
        LocalDate inicio = referencia.atDay(1);
        LocalDate fim = referencia.atEndOfMonth();

        List<Transacao> transacoesMes = transacaoRepository.findByDataBetweenOrderByDataDesc(inicio, fim);

        DashboardDTO dto = new DashboardDTO();
        dto.setMes(referencia.toString());
        dto.setSaldoTotal(calcularSaldoTotal());
        dto.setReceitasMes(FinanceUtils.somarPorTipo(transacoesMes, TipoTransacao.RECEITA));
        dto.setDespesasMes(FinanceUtils.somarPorTipo(transacoesMes, TipoTransacao.DESPESA));
        dto.setSaldoMes(dto.getReceitasMes().subtract(dto.getDespesasMes()));
        dto.setDespesasPorCategoria(agruparDespesasPorCategoria(transacoesMes));
        dto.setEvolucaoMensal(montarEvolucao(referencia));
        dto.setUltimasTransacoes(
                transacaoRepository.findTop5ByOrderByDataDescIdDesc()
                        .stream().map(TransacaoDTO::new).toList());
        return dto;
    }

    /** Saldo total = soma do saldo atual de todas as contas. */
    private BigDecimal calcularSaldoTotal() {
        return contaRepository.findAll().stream()
                .map(c -> new ContaDTO(c).getSaldoAtual())
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    private List<CategoriaValorDTO> agruparDespesasPorCategoria(List<Transacao> transacoes) {
        Map<Categoria, BigDecimal> mapa = new LinkedHashMap<>();
        for (Transacao t : transacoes) {
            if (t.getTipo() == TipoTransacao.DESPESA && t.getCategoria() != null) {
                mapa.merge(t.getCategoria(), t.getValor(), BigDecimal::add);
            }
        }
        BigDecimal total = mapa.values().stream().reduce(BigDecimal.ZERO, BigDecimal::add);

        List<CategoriaValorDTO> resultado = new ArrayList<>();
        mapa.forEach((cat, valor) -> resultado.add(new CategoriaValorDTO(
                cat.getId(), cat.getNome(), cat.getCor(), valor,
                FinanceUtils.percentual(valor, total))));
        // Maiores despesas primeiro.
        resultado.sort((a, b) -> b.getValor().compareTo(a.getValor()));
        return resultado;
    }

    private List<EvolucaoMensalDTO> montarEvolucao(YearMonth referencia) {
        List<EvolucaoMensalDTO> serie = new ArrayList<>();
        for (int i = MESES_EVOLUCAO - 1; i >= 0; i--) {
            YearMonth ym = referencia.minusMonths(i);
            List<Transacao> doMes = transacaoRepository
                    .findByDataBetweenOrderByDataDesc(ym.atDay(1), ym.atEndOfMonth());
            serie.add(new EvolucaoMensalDTO(
                    ym.toString(),
                    FinanceUtils.labelMes(ym),
                    FinanceUtils.somarPorTipo(doMes, TipoTransacao.RECEITA),
                    FinanceUtils.somarPorTipo(doMes, TipoTransacao.DESPESA)));
        }
        return serie;
    }
}
