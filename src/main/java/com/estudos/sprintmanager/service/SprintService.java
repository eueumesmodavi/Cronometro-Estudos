package com.estudos.sprintmanager.service;

import com.estudos.sprintmanager.model.Sprint;
import com.estudos.sprintmanager.repository.SprintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service

public class SprintService {

    @Autowired
    private SprintRepository repository;

    public Sprint criar(Sprint sprint){
        return repository.save(sprint);
    }

    public List<Sprint> listar(){
        return repository.findAll();
    }

    public void deletar(Long id){
        repository.deleteById(id);
    }

    public Sprint atualizar(Long id, Sprint sprintAtualizado){
        sprintAtualizado.setId(id);
        return repository.save(sprintAtualizado);
    }
}
