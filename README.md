# Cronômetro de Estudos
# Sprint Manager

Um sistema web *Full-Stack* desenvolvido para gerenciar, cronometrar e registrar ciclos de foco (Sprints) vinculados a diferentes assuntos. O projeto aplica os conceitos de **API RESTful**, comunicação assíncrona com o Front-end e persistência de dados em um banco de dados relacional.

## Tecnologias Utilizadas

Este projeto foi construído utilizando as seguintes tecnologias:

**Back-end:**
* **Java** 
* **Spring Boot** (Web, Data JPA)
* **PostgreSQL** (Banco de dados físico de produção)
* **Hibernate** (Mapeamento Objeto-Relacional)
* **Maven** (Gerenciamento de dependências)

**Front-end:**
* **HTML5 / CSS3**
* **JavaScript (Vanilla)** (Uso de `fetch API` e `async/await`)
* **Bootstrap 5** (Componentes e responsividade)

## Arquitetura e Diferenciais do Projeto

* **API REST:** O Back-end e o Front-end são desacoplados. A comunicação ocorre estritamente via pacotes JSON, respeitando os verbos HTTP (`POST`, `GET`).
* **Segurança de Credenciais:** As senhas do banco de dados não estão expostas no código-fonte. O projeto utiliza injeção de **Variáveis de Ambiente** (`${DB_PASSWORD}`) para garantir a segurança da infraestrutura.
* **Integridade Referencial:** O salvamento das Sprints está atrelado a uma tabela "Pai" (Assuntos). O sistema gerencia a criação de IDs dinamicamente no Front-end e persiste as relações no banco de dados.
