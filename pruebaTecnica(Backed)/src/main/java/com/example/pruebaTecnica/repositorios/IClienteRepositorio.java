package com.example.pruebaTecnica.repositorios;

import com.example.pruebaTecnica.modelos.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IClienteRepositorio extends JpaRepository<Cliente,Integer> {
}
