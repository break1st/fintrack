package br.ifmg.fintrack.services;

import br.ifmg.fintrack.dto.ContaDTO;
import br.ifmg.fintrack.entities.Conta;
import br.ifmg.fintrack.entities.Usuario;
import br.ifmg.fintrack.repositories.ContaRepository;
import br.ifmg.fintrack.repositories.UsuarioRepository;
import br.ifmg.fintrack.services.exceptions.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ContaService {

    /** Sistema sem autenticacao: todas as operacoes usam o usuario de seed (id=1). */
    private static final Long USUARIO_PADRAO_ID = 1L;

    private final ContaRepository contaRepository;
    private final UsuarioRepository usuarioRepository;

    public ContaService(ContaRepository contaRepository, UsuarioRepository usuarioRepository) {
        this.contaRepository = contaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public List<ContaDTO> findAll() {
        return contaRepository.findAll()
                .stream()
                .map(ContaDTO::new)
                .toList();
    }

    @Transactional(readOnly = true)
    public ContaDTO findById(Long id) {
        return new ContaDTO(getById(id));
    }

    @Transactional(readOnly = true)
    public Conta getById(Long id) {
        return contaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Conta nao encontrada"));
    }

    @Transactional
    public ContaDTO insert(ContaDTO dto) {
        Conta conta = new Conta();
        copyDtoToEntity(dto, conta);
        conta.setUsuario(getUsuarioPadrao());
        conta = contaRepository.save(conta);
        return new ContaDTO(conta);
    }

    @Transactional
    public ContaDTO update(Long id, ContaDTO dto) {
        Conta conta = getById(id);
        copyDtoToEntity(dto, conta);
        conta = contaRepository.save(conta);
        return new ContaDTO(conta);
    }

    @Transactional
    public void delete(Long id) {
        if (!contaRepository.existsById(id)) {
            throw new ResourceNotFoundException("Conta nao encontrada");
        }
        contaRepository.deleteById(id);
    }

    private void copyDtoToEntity(ContaDTO dto, Conta conta) {
        conta.setNome(dto.getNome());
        conta.setTipo(dto.getTipo());
        conta.setSaldoInicial(dto.getSaldoInicial());
        conta.setCor(dto.getCor());
    }

    private Usuario getUsuarioPadrao() {
        return usuarioRepository.findById(USUARIO_PADRAO_ID)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario padrao nao encontrado"));
    }
}
