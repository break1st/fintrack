package br.ifmg.fintrack.services;

import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.entities.Transacao;
import br.ifmg.fintrack.services.exceptions.BusinessException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.YearMonth;
import java.time.format.DateTimeParseException;
import java.util.List;

/**
 * Utilitarios de calculo compartilhados pelos servicos analiticos
 * (Dashboard, Orcamento e Relatorio).
 */
public final class FinanceUtils {

    private static final String[] MESES_ABREV = {
            "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
            "Jul", "Ago", "Set", "Out", "Nov", "Dez"
    };

    private FinanceUtils() {
    }

    /** Converte "YYYY-MM" em YearMonth; se nulo/vazio, retorna o mes atual. */
    public static YearMonth parseMesOuAtual(String mes) {
        if (mes == null || mes.isBlank()) {
            return YearMonth.now();
        }
        try {
            return YearMonth.parse(mes);
        } catch (DateTimeParseException e) {
            throw new BusinessException("Mes invalido. Use o formato YYYY-MM (ex.: 2026-07)");
        }
    }

    /** Soma os valores das transacoes de um determinado tipo, com 2 casas decimais. */
    public static BigDecimal somarPorTipo(List<Transacao> transacoes, TipoTransacao tipo) {
        return transacoes.stream()
                .filter(t -> t.getTipo() == tipo)
                .map(Transacao::getValor)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);
    }

    /** Percentual de parte sobre total (0 quando total e zero), com 2 casas decimais. */
    public static BigDecimal percentual(BigDecimal parte, BigDecimal total) {
        if (total == null || total.compareTo(BigDecimal.ZERO) == 0) {
            return BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        }
        return parte.multiply(BigDecimal.valueOf(100))
                .divide(total, 2, RoundingMode.HALF_UP);
    }

    /** Rotulo amigavel de um mes, ex.: "Jul/26". */
    public static String labelMes(YearMonth ym) {
        return MESES_ABREV[ym.getMonthValue() - 1] + "/" + String.format("%02d", ym.getYear() % 100);
    }
}
