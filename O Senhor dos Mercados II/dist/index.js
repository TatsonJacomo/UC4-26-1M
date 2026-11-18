"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Personagem_1 = require("./Personagem");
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
const seuZe = new Personagem_1.Persongem("Seu Zé", 100, 100, 250, 80);
const fredo = new Personagem_1.Persongem("Fredo", 100, 100, 300, 45);
const samuel = new Personagem_1.Persongem("Samuel", 80, 150, 61, 86);
const diegolas = new Personagem_1.Persongem("Diegolas", 45, 70, 150, 18);
// O menu deve permitir visualizar os membros da Sociedade e seus atributos.
const sociedade = [
    seuZe,
    fredo,
    samuel,
    diegolas
];
//Exibir os personagens
console.log("====== SOCIEDADE DO SEU ZÉ ======");
sociedade.forEach((personagem) => {
    personagem.exibirStatus();
});
console.log("==== STATUS INICIAL ====");
seuZe.exibirStatus();
console.log("\n=== DANO ===");
seuZe.receberDano(50);
seuZe.exibirStatus();
console.log("\n=== CURA ===");
seuZe.curar(30);
seuZe.exibirStatus();
console.log("\n=== TESTE DE VALORES NEGATIVOS ===");
seuZe.receberDano(-20);
seuZe.curar(-10);
console.log("\nEstá vivo?", seuZe.estaVivo());
