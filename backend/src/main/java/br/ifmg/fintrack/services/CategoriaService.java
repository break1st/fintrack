package br.ifmg.fintrack.services;

import br.ifmg.fintrack.constants.TipoCategoria;
import br.ifmg.fintrack.dto.CategoriaDTO;
import br.ifmg.fintrack.entities.Categoria;
import br.ifmg.fintrack.entities.Usuario;
import br.ifmg.fintrack.repositories.CategoriaRepository;
import br.ifmg.fintrack.repositories.UsuarioRepository;
import br.ifmg.fintrack.services.exceptions.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CategoriaService {

    private static final Long USUARIO_PADRAO_ID = 1L;

    private final CategoriaRepository categoriaRepository;
    private final UsuarioRepository usuarioRepository;

    public CategoriaService(CategoriaRepository categoriaRepository, UsuarioRepository usuarioRepository) {
        this.categoriaRepository = categoriaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public List<CategoriaDTO> findAll(TipoCategoria tipo) {
        List<Categoria> categorias = (tipo != null)
                ? categoriaRepository.findByTipo(tipo)
                : categoriaRepository.findAll();
        return categorias.stream().map(CategoriaDTO::new).toList();
    }

    @Transactional(readOnly = true)
    public CategoriaDTO findById(Long id) {
        return new CategoriaDTO(getById(id));
    }

    @Transactional(readOnly = true)
    public Categoria getById(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoria nao encontrada"));
    }

    @Transactional
    public CategoriaDTO insert(CategoriaDTO dto) {
        Categoria categoria = new Categoria();
        copyDtoToEntity(dto, categoria);
        categoria.setUsuario(getUsuarioPadrao());
        categoria = categoriaRepository.save(categoria);
        return new CategoriaDTO(categoria);
    }

    @Transactional
    public CategoriaDTO update(Long id, CategoriaDTO dto) {
        Categoria categoria = getById(id);
        copyDtoToEntity(dto, categoria);
        categoria = categoriaRepository.save(categoria);
        return new CategoriaDTO(categoria);
    }

    /**
     * Atualiza apenas o orcamento mensal de uma categoria (usado pelos sliders da tela de Orcamento).
     */
    @Transactional
    public CategoriaDTO atualizarOrcamento(Long id, BigDecimal orcamentoMensal) {
        Categoria categoria = getById(id);
        categoria.setOrcamentoMensal(orcamentoMensal);
        categoria = categoriaRepository.save(categoria);
        return new CategoriaDTO(categoria);
    }

    @Transactional
    public void delete(Long id) {
        if (!categoriaRepository.existsById(id)) {
            throw new ResourceNotFoundException("Categoria nao encontrada");
        }
        categoriaRepository.deleteById(id);
    }

    private void copyDtoToEntity(CategoriaDTO dto, Categoria categoria) {
        categoria.setNome(dto.getNome());
        categoria.setTipo(dto.getTipo());
        categoria.setCor(dto.getCor());
        categoria.setIcone(dto.getIcone());
        categoria.setOrcamentoMensal(dto.getOrcamentoMensal());
    }

    private Usuario getUsuarioPadrao() {
        return usuarioRepository.findById(USUARIO_PADRAO_ID)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario padrao nao encontrado"));
    }
}
