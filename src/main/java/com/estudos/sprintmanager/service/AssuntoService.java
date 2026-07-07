package com.estudos.sprintmanager.service;

import com.estudos.sprintmanager.model.Assunto;
import com.estudos.sprintmanager.repository.AssuntoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssuntoService {

    @Autowired
    private AssuntoRepository repository;


    public Assunto criarAssunto(Assunto assunto){
        return repository.save(assunto);
    }

    public List<Assunto> listarAssuntos(){
        return repository.findAll();
    }

    public void deletar(Long id){
        repository.deleteById(id);
    }

    public Assunto atualizar(Long id, Assunto assuntoAtualizado){
        assuntoAtualizado.setId(id);
        return repository.save(assuntoAtualizado);
    }
}

