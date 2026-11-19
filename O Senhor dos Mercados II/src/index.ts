import * as readline from "readline-sync"
import { Personagem } from "./Personagem";
import { Guerreiro } from "./Guerreiro";
import { Guardiao } from "./Guardiao";
import { Arqueiro } from "./Arqueiro";


// let executando:boolean = true;

// while (executando) {

// console.log("====== MENU ======\n1 - Opção 1\n2 - Opção 2\n3 - Opção 3\n4 - Sair")

// const escolha:number = readline.questionInt("Escolha uma opção: ")

// switch(escolha) {
//     case 1:
//         console.log("Você escolheu a opção 1")
//             break
//     case 2:
//         console.log("Você escolheu a opção 2")
//             break
//     case 3:
//         console.log("Você escolheu a opção 3")
//             break
//     case 4:
//         console.log("Você escolheu a opção 4")
//         break
//     default:
//         console.log("Você escolheu a opção inválida")
//             break

// }
// }



// Instancie, inicialmente, Seu Zé, Fredo, Samuel e Diegolas.
const seuZe = new Personagem("Seu Zé", 100, 100, 250, 80)
const fredo = new Personagem("Fredo", 100, 100, 300, 45)
const samuel = new Personagem("Samuel", 80, 150, 61, 86)
const diegolas = new Personagem("Diegolas", 45, 70, 150, 18)


// 01 O menu deve permitir visualizar os membros da Sociedade e seus atributos.
const sociedade:Personagem[] = [
    seuZe,
    fredo,
    samuel,
    diegolas
]

//Exibir os personagens
console.log("====== SOCIEDADE DO SEU ZÉ ======")

sociedade.forEach((personagem) => {
    personagem.exibirStatus()
})

// 02 Teste situações extremas: dano maior que a vida, cura exagerada e valores negativos.
console.log("==== STATUS INICIAL ====")
seuZe.exibirStatus()

console.log("\n=== DANO ===")
seuZe.receberDano(50)
seuZe.exibirStatus()

console.log("\n=== CURA ===");
seuZe.curar(30);
seuZe.exibirStatus()

console.log("\n=== TESTE DE VALORES NEGATIVOS ===")
seuZe.receberDano(-20);
seuZe.curar(-10);

console.log("\nEstá vivo?", seuZe.estaVivo())



// 03 Seu Zé, Diegolas e Samuel devem compartilhar uma base, mas funcionar como personagens diferentes.

const Ze = new Guerreiro("Seu Zé")
const fredoo = new Arqueiro("Fredo");
const diegoolas = new Guerreiro("Diegolas");
const samueel = new Guardiao("Samuel");

Ze.exibirStatus();
fredoo.exibirStatus();
diegoolas.exibirStatus();
samueel.exibirStatus();





// 04 Uma mesma opção do menu deve executar ataques diferentes, de acordo com o herói selecionado.
const inimigo = new Personagem(
    "Fiscal de Preços",
    200,
    200,
    15,
    5
);

// Coleção de personagens
const Sociedade:Personagem[] = [Ze, fredoo, samueel];

// Todos executam o mesmo método
for (const heroi of sociedade) {
    heroi.atacar(inimigo);
}

inimigo.exibirStatus();



// 05
console.log("=== TESTE DAS INTERFACES ===");

// Guerreiro
Ze.equipar("Facão de Cortar Salame");
Ze.usarHabilidadeEspecial();

// Arqueiro
fredoo.usarHabilidadeEspecial();

// Guardião
samueel.curarAliado(Ze);

// Ver status
Ze.exibirStatus();













