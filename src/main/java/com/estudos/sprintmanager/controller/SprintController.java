package com.estudos.sprintmanager.controller;

import com.estudos.sprintmanager.model.Sprint;
import com.estudos.sprintmanager.service.SprintService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sprints")

public class SprintController {

    @Autowired
    private SprintService service;

    @GetMapping
    public List<Sprint> findAll() {
        return service.listar();
    }

    @PostMapping
    public Sprint save(@RequestBody Sprint sprint) {
        return service.criar(sprint);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id){
        service.deletar(id);
    }

    @PutMapping("/{id}")
    public Sprint atualizar(@PathVariable Long id, @RequestBody Sprint sprint){
        return service.atualizar(id, sprint);
    }


}
