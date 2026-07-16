package com.estudos.sprintmanager.controller;

import com.estudos.sprintmanager.model.Assunto;
import com.estudos.sprintmanager.repository.AssuntoRepository;
import com.estudos.sprintmanager.service.AssuntoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/assuntos")
@CrossOrigin("*")
public class AssuntoController {

    @Autowired
    private AssuntoService service;

    @GetMapping
    public List<Assunto> listar(){
        return service.listarAssuntos();
    }

    @PostMapping
    public Assunto criar(@RequestBody Assunto assunto){
        return service.criarAssunto(assunto);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id){
        service.deletar(id);
    }

    @PutMapping("/{id}")
    public Assunto atualizar(@PathVariable Long id, @RequestBody Assunto assunto){
        return service.atualizar(id, assunto);
    }

}
