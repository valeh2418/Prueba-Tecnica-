package com.example.pruebaTecnica.servicio;

import com.example.pruebaTecnica.modelos.Cliente;
import com.example.pruebaTecnica.repositorios.IClienteRepositorio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class FormularioServicio {

    @Autowired
    IClienteRepositorio repositorio;


    public boolean guardarFormulario(Cliente datosFormulario) throws Exception {
        try {
            repositorio.save(datosFormulario);
            return true;
        } catch (Exception error) {
            throw new Exception(error.getMessage());
        }
    }

}
