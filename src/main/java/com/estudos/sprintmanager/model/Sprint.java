package com.estudos.sprintmanager.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "tb_sprint")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Sprint {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;
    private LocalDateTime dataInicio;
    private LocalDateTime dataFim;
    private Integer duracaoEsperadaMinutos;

    @ManyToOne
    @JoinColumn(name = "assunto_id")
    private Assunto assunto;

}
