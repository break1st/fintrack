package br.ifmg.fintrack.repositories;

import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.entities.Transacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface TransacaoRepository extends JpaRepository<Transacao, Long> {

    /**
     * Busca transacoes aplicando filtros opcionais. Cada parametro nulo e ignorado,
     * o que permite combinar periodo, conta, categoria e tipo livremente.
     */
    @Query("""
            SELECT t FROM Transacao t
            WHERE (:dataInicio IS NULL OR t.data >= :dataInicio)
              AND (:dataFim IS NULL OR t.data <= :dataFim)
              AND (:contaId IS NULL OR t.conta.id = :contaId)
              AND (:categoriaId IS NULL OR t.categoria.id = :categoriaId)
              AND (:tipo IS NULL OR t.tipo = :tipo)
            ORDER BY t.data DESC, t.id DESC
            """)
    List<Transacao> buscarComFiltros(@Param("dataInicio") LocalDate dataInicio,
                                     @Param("dataFim") LocalDate dataFim,
                                     @Param("contaId") Long contaId,
                                     @Param("categoriaId") Long categoriaId,
                                     @Param("tipo") TipoTransacao tipo);

    /** Transacoes de um intervalo de datas (usada pelos endpoints analiticos). */
    List<Transacao> findByDataBetweenOrderByDataDesc(LocalDate dataInicio, LocalDate dataFim);

    /** Ultimas transacoes cadastradas (para o dashboard). */
    List<Transacao> findTop5ByOrderByDataDescIdDesc();
}
