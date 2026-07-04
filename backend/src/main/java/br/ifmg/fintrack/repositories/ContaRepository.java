package br.ifmg.fintrack.repositories;

import br.ifmg.fintrack.entities.Conta;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContaRepository extends JpaRepository<Conta, Long> {
}
