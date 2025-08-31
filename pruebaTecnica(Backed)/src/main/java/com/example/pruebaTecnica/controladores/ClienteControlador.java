package com.example.pruebaTecnica.controladores;

import com.example.pruebaTecnica.modelos.Cliente;
import com.example.pruebaTecnica.servicio.FormularioServicio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/cliente")
public class ClienteControlador {

    @Autowired
    private FormularioServicio servicio;

    @PostMapping
    public ResponseEntity<?> guardarFormulario(@RequestBody Cliente datosAlFront) {
        try{
            return ResponseEntity
                    .status(HttpStatus.OK)
                    .body(servicio.guardarFormulario(datosAlFront));

        } catch (Exception error) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(error.getMessage());
        }
    }
}
