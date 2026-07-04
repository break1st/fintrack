package br.ifmg.fintrack.config;

import br.ifmg.fintrack.constants.TipoCategoria;
import br.ifmg.fintrack.constants.TipoConta;
import br.ifmg.fintrack.constants.TipoTransacao;
import br.ifmg.fintrack.entities.Categoria;
import br.ifmg.fintrack.entities.Conta;
import br.ifmg.fintrack.entities.Transacao;
import br.ifmg.fintrack.entities.Usuario;
import br.ifmg.fintrack.repositories.CategoriaRepository;
import br.ifmg.fintrack.repositories.ContaRepository;
import br.ifmg.fintrack.repositories.TransacaoRepository;
import br.ifmg.fintrack.repositories.UsuarioRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/**
 * Popula o banco H2 no startup com dados realistas para que os dashboards e
 * relatorios ja nascam ricos: 1 usuario, 3 contas, 8 categorias e ~60 transacoes
 * distribuidas nos ultimos 6 meses. Usa uma semente fixa para ser reproduzivel.
 */
@Configuration
public class DataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    private final UsuarioRepository usuarioRepository;
    private final ContaRepository contaRepository;
    private final CategoriaRepository categoriaRepository;
    private final TransacaoRepository transacaoRepository;

    private final Random random = new Random(42);

    public DataInitializer(UsuarioRepository usuarioRepository,
                           ContaRepository contaRepository,
                           CategoriaRepository categoriaRepository,
                           TransacaoRepository transacaoRepository) {
        this.usuarioRepository = usuarioRepository;
        this.contaRepository = contaRepository;
        this.categoriaRepository = categoriaRepository;
        this.transacaoRepository = transacaoRepository;
    }

    @Override
    public void run(String... args) {
        if (usuarioRepository.count() > 0) {
            return; // ja inicializado
        }

        Usuario usuario = usuarioRepository.save(new Usuario(null, "Breno Alves", "breno@fintrack.dev"));

        List<Conta> contas = seedContas(usuario);
        List<Categoria> receitas = new ArrayList<>();
        List<Categoria> despesas = new ArrayList<>();
        seedCategorias(usuario, receitas, despesas);

        seedTransacoes(contas, receitas, despesas);

        logger.info("FinTrack: seed concluido - {} contas, {} categorias, {} transacoes",
                contaRepository.count(), categoriaRepository.count(), transacaoRepository.count());
    }

    private List<Conta> seedContas(Usuario usuario) {
        List<Conta> contas = List.of(
                new Conta(null, "Nubank", TipoConta.CORRENTE, new BigDecimal("2500.00"), "#8A05BE"),
                new Conta(null, "Poupanca CEF", TipoConta.POUPANCA, new BigDecimal("8000.00"), "#0070C0"),
                new Conta(null, "Carteira", TipoConta.CARTEIRA, new BigDecimal("300.00"), "#4CAF50")
        );
        contas.forEach(c -> c.setUsuario(usuario));
        return contaRepository.saveAll(contas);
    }

    private void seedCategorias(Usuario usuario, List<Categoria> receitas, List<Categoria> despesas) {
        // Receitas (sem orcamento).
        receitas.add(new Categoria(null, "Salario", TipoCategoria.RECEITA, "#4CAF50", "wallet", null));
        receitas.add(new Categoria(null, "Freelance", TipoCategoria.RECEITA, "#00CC14", "laptop", null));

        // Despesas (algumas com orcamento mensal definido).
        despesas.add(new Categoria(null, "Alimentacao", TipoCategoria.DESPESA, "#F23333", "utensils", new BigDecimal("900.00")));
        despesas.add(new Categoria(null, "Moradia", TipoCategoria.DESPESA, "#338BF2", "home", new BigDecimal("1600.00")));
        despesas.add(new Categoria(null, "Transporte", TipoCategoria.DESPESA, "#F98906", "car", new BigDecimal("450.00")));
        despesas.add(new Categoria(null, "Lazer", TipoCategoria.DESPESA, "#9C27B0", "gamepad-2", new BigDecimal("350.00")));
        despesas.add(new Categoria(null, "Saude", TipoCategoria.DESPESA, "#E91E63", "heart-pulse", new BigDecimal("300.00")));
        despesas.add(new Categoria(null, "Educacao", TipoCategoria.DESPESA, "#3F51B5", "book-open", null));

        List<Categoria> todas = new ArrayList<>();
        todas.addAll(receitas);
        todas.addAll(despesas);
        todas.forEach(c -> c.setUsuario(usuario));
        categoriaRepository.saveAll(todas);
    }

    private void seedTransacoes(List<Conta> contas, List<Categoria> receitas, List<Categoria> despesas) {
        Conta corrente = contas.get(0);
        List<Transacao> transacoes = new ArrayList<>();
        YearMonth mesAtual = YearMonth.now();

        // Percorre os ultimos 6 meses (incluindo o atual).
        for (int i = 5; i >= 0; i--) {
            YearMonth ym = mesAtual.minusMonths(i);

            // --- Receita fixa: salario todo dia 5 ---
            transacoes.add(new Transacao(null, "Salario mensal",
                    valor(4800, 5200), diaDoMes(ym, 5), TipoTransacao.RECEITA,
                    corrente, receitas.get(0)));

            // --- Receita eventual: freelance em alguns meses ---
            if (random.nextBoolean()) {
                transacoes.add(new Transacao(null, "Projeto freelance",
                        valor(600, 1800), diaDoMes(ym, 8 + random.nextInt(15)), TipoTransacao.RECEITA,
                        corrente, receitas.get(1)));
            }

            // --- Despesas variadas (8 a 10 por mes) ---
            int qtdDespesas = 8 + random.nextInt(3);
            for (int d = 0; d < qtdDespesas; d++) {
                Categoria categoria = despesas.get(random.nextInt(despesas.size()));
                Conta conta = contas.get(random.nextInt(contas.size()));
                transacoes.add(new Transacao(null,
                        descricaoDespesa(categoria.getNome()),
                        valorDespesa(categoria.getNome()),
                        diaDoMes(ym, 1 + random.nextInt(27)),
                        TipoTransacao.DESPESA,
                        conta, categoria));
            }
        }

        transacaoRepository.saveAll(transacoes);
    }

    // ----------------- helpers de geracao -----------------

    /** Retorna um dia valido do mes, sem ultrapassar a data de hoje no mes corrente. */
    private LocalDate diaDoMes(YearMonth ym, int dia) {
        int diaValido = Math.min(dia, ym.lengthOfMonth());
        LocalDate data = ym.atDay(diaValido);
        LocalDate hoje = LocalDate.now();
        return data.isAfter(hoje) ? hoje : data;
    }

    private BigDecimal valor(int min, int max) {
        int cents = min * 100 + random.nextInt((max - min) * 100 + 1);
        return BigDecimal.valueOf(cents, 2);
    }

    private BigDecimal valorDespesa(String categoria) {
        return switch (categoria) {
            case "Moradia" -> valor(1200, 1600);
            case "Alimentacao" -> valor(40, 320);
            case "Transporte" -> valor(20, 180);
            case "Lazer" -> valor(30, 250);
            case "Saude" -> valor(50, 400);
            case "Educacao" -> valor(90, 500);
            default -> valor(30, 200);
        };
    }

    private String descricaoDespesa(String categoria) {
        String[] opcoes = switch (categoria) {
            case "Moradia" -> new String[]{"Aluguel", "Conta de luz", "Conta de agua", "Internet"};
            case "Alimentacao" -> new String[]{"Supermercado", "Restaurante", "Delivery", "Padaria", "Cafe"};
            case "Transporte" -> new String[]{"Combustivel", "Uber", "Onibus", "Estacionamento"};
            case "Lazer" -> new String[]{"Cinema", "Streaming", "Show", "Jogos", "Bar com amigos"};
            case "Saude" -> new String[]{"Farmacia", "Consulta medica", "Academia", "Exames"};
            case "Educacao" -> new String[]{"Curso online", "Livros", "Mensalidade", "Workshop"};
            default -> new String[]{"Compra diversa"};
        };
        return opcoes[random.nextInt(opcoes.length)];
    }
}
