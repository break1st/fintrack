package br.ifmg.fintrack.services;

import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.dto.TransacaoDTO;
import br.ifmg.fintrack.entities.Transacao;
import br.ifmg.fintrack.repositories.TransacaoRepository;
import br.ifmg.fintrack.services.exceptions.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class TransacaoService {

    private final TransacaoRepository transacaoRepository;
    private final ContaService contaService;
    private final CategoriaService categoriaService;

    public TransacaoService(TransacaoRepository transacaoRepository,
                            ContaService contaService,
                            CategoriaService categoriaService) {
        this.transacaoRepository = transacaoRepository;
        this.contaService = contaService;
        this.categoriaService = categoriaService;
    }

    /**
     * Lista transacoes aplicando filtros opcionais (periodo, conta, categoria e tipo).
     * Qualquer parametro nulo e ignorado.
     */
    @Transactional(readOnly = true)
    public List<TransacaoDTO> findAll(LocalDate dataInicio, LocalDate dataFim,
                                      Long contaId, Long categoriaId, TipoTransacao tipo) {
        return transacaoRepository
                .buscarComFiltros(dataInicio, dataFim, contaId, categoriaId, tipo)
                .stream()
                .map(TransacaoDTO::new)
                .toList();
    }

    @Transactional(readOnly = true)
    public TransacaoDTO findById(Long id) {
        return new TransacaoDTO(getById(id));
    }

    @Transactional(readOnly = true)
    public Transacao getById(Long id) {
        return transacaoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Transacao nao encontrada"));
    }

    @Transactional
    public TransacaoDTO insert(TransacaoDTO dto) {
        Transacao transacao = new Transacao();
        copyDtoToEntity(dto, transacao);
        transacao = transacaoRepository.save(transacao);
        return new TransacaoDTO(transacao);
    }

    @Transactional
    public TransacaoDTO update(Long id, TransacaoDTO dto) {
        Transacao transacao = getById(id);
        copyDtoToEntity(dto, transacao);
        transacao = transacaoRepository.save(transacao);
        return new TransacaoDTO(transacao);
    }

    @Transactional
    public void delete(Long id) {
        if (!transacaoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Transacao nao encontrada");
        }
        transacaoRepository.deleteById(id);
    }

    private void copyDtoToEntity(TransacaoDTO dto, Transacao transacao) {
        transacao.setDescricao(dto.getDescricao());
        transacao.setValor(dto.getValor());
        transacao.setData(dto.getData());
        transacao.setTipo(dto.getTipo());
        // getById dos servicos ja lanca ResourceNotFoundException quando o id nao existe.
        transacao.setConta(contaService.getById(dto.getContaId()));
        transacao.setCategoria(categoriaService.getById(dto.getCategoriaId()));
    }
}
