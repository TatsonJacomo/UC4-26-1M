
# O Senhor dos Mercados II — As Duas Redes

## Sobre o projeto

Este projeto é um jogo de RPG desenvolvido em TypeScript,
executado através do terminal.

O objetivo do projeto é colocar em prática os conceitos
de Programação Orientada a Objetos aprendidos durante
as aulas da UC4.

O jogador deverá escolher um integrante da Sociedade
do Seu Zé, enfrentar os inimigos e destruir o
Servidor da Perdição.

## Objetivos de aprendizagem

- Classes e objetos.
- Construtores.
- Encapsulamento.
- Herança.
- Polimorfismo.
- Interfaces.
- Métodos e atributos.
- Estruturas condicionais.
- Estruturas de repetição.
- Organização de código.

## Tecnologias utilizadas

- TypeScript
- Node.js
- Readline-sync
- Visual Studio Code
- Git e GitHub

## Personagens

| Personagem | Classe | Habilidade |
|------------|--------|------------|
| Seu Zé | Guerreiro | Golpe do Facão |
| Fredo | Arqueiro | Chuva de Flechas |
| Diegolas | Guerreiro | Golpe do Facão |
| Samuel | Guardião | Cura |

## Inimigos

A jornada possui três inimigos que devem ser
enfrentados em sequência.

1. Fiscal de Preços - Rede Alfa.
2. Operador de Ofertas - Rede Ômega.
3. Balrog do Boleto - Chefe final.

Após derrotar todos os inimigos, a Sociedade
do Seu Zé destrói o Servidor da Perdição.

## Funcionalidades

- Visualização dos personagens e seus atributos.
- Seleção de heróis.
- Combate por turnos.
- Ataques normais e habilidades especiais.
- Contra-ataque dos inimigos.
- Controle de vida, ataque e defesa.
- Validação de personagens derrotados.
- Progressão da jornada.
- Mensagens de vitória e derrota.
- Reinício da partida.
- Testes separados da execução do jogo.

## Estrutura do projeto

    src/
    ├── interfaces/
    │   ├── Curavel.ts
    │   ├── Equipavel.ts
    │   └── HabilidadeEspecial.ts
    ├── Arqueiro.ts
    ├── BalrogBoleto.ts
    ├── Guardiao.ts
    ├── Guerreiro.ts
    ├── Inimigo.ts
    ├── OperadorOfertas.ts
    ├── Personagem.ts
    ├── index.ts

## Como executar o projeto

### Pré-requisitos

- Node.js

### Instalação das dependências

    npm install

### Executar o jogo

    npm start

## Menu principal

    1 - Ver Sociedade
    2 - Escolher herói
    3 - Enfrentar inimigo
    4 - Ver jornada
    5 - Reiniciar jogo
    0 - Sair

## Conceitos de Programação Orientada a Objetos

### Encapsulamento

Os atributos de vida e vida máxima são privados.
O acesso e a alteração desses valores são realizados
através de métodos da classe Personagem.

### Herança

As classes Guerreiro, Arqueiro, Guardiao e as classes
dos inimigos herdam atributos e métodos da classe
Personagem.

### Polimorfismo

Cada classe de herói possui sua própria implementação
do método atacar(), permitindo diferentes comportamentos
durante o combate.

### Interfaces

Foram utilizadas três interfaces:

- Curavel: define a capacidade de realizar curas.
- Equipavel: define a capacidade de equipar itens.
- HabilidadeEspecial: define a utilização de
  habilidades especiais.

## Considerações finais

O desenvolvimento deste projeto permitiu aplicar
na prática os conceitos de Programação Orientada
a Objetos utilizando TypeScript.

Durante as missões, o sistema foi desenvolvido
gradualmente, desde a criação das primeiras classes
até a implementação de um jogo interativo completo.

## Autor

Tatson Oliveira Jácomo

Projeto acadêmico - UC4
