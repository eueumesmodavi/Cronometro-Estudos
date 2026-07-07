package com.estudos.sprintmanager.repository;

import com.estudos.sprintmanager.model.Sprint;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SprintRepository extends JpaRepository<Sprint, Long> {
}
