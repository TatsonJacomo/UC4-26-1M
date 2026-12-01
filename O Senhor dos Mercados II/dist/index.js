"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline-sync"));
const Personagem_1 = require("./Personagem");
const Guerreiro_1 = require("./Guerreiro");
const Guardiao_1 = require("./Guardiao");
const Arqueiro_1 = require("./Arqueiro");
const Inimigo_1 = require("./Inimigo");
const OperadorOfertas_1 = require("./OperadorOfertas");
const BalrogBoleto_1 = require("./BalrogBoleto");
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
const seuZe = new Personagem_1.Personagem("Seu Zé", 100, 100, 250, 80);
const fredo = new Personagem_1.Personagem("Fredo", 100, 100, 300, 45);
const samuel = new Personagem_1.Personagem("Samuel", 80, 150, 61, 86);
const diegolas = new Personagem_1.Personagem("Diegolas", 45, 70, 150, 18);
// 01 O menu deve permitir visualizar os membros da Sociedade e seus atributos.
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
// 02 Teste situações extremas: dano maior que a vida, cura exagerada e valores negativos.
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
// 03 Seu Zé, Diegolas e Samuel devem compartilhar uma base, mas funcionar como personagens diferentes.
const Ze = new Guerreiro_1.Guerreiro("Seu Zé");
const fredoo = new Arqueiro_1.Arqueiro("Fredo");
const diegoolas = new Guerreiro_1.Guerreiro("Diegolas");
const samueel = new Guardiao_1.Guardiao("Samuel");
Ze.exibirStatus();
fredoo.exibirStatus();
diegoolas.exibirStatus();
samueel.exibirStatus();
// 04 Uma mesma opção do menu deve executar ataques diferentes, de acordo com o herói selecionado.
const inimigo = new Personagem_1.Personagem("Fiscal de Preços", 200, 200, 15, 5);
// Coleção de personagens
const Sociedade = [
    Ze,
    fredoo,
    diegoolas,
    samueel
];
// Todos executam o mesmo método
for (const heroi of Sociedade) {
    heroi.atacar(inimigo);
}
inimigo.exibirStatus();
// 05 Utilizando uma interface como tipo de parâmetro
function equiparHeroi(heroi, item) {
    heroi.equipar(item);
}
// 05
console.log("=== TESTE DAS INTERFACES ===");
// Teste da interface Equipavel
equiparHeroi(Ze, "Facão de Cortar Salame");
// Teste da interface HabilidadeEspecial
Ze.usarHabilidadeEspecial(inimigo);
fredoo.usarHabilidadeEspecial(inimigo);
inimigo.exibirStatus();
// Teste da interface Curavel
Ze.receberDano(50);
samueel.curarAliado(Ze);
Ze.exibirStatus();
// 06 - Menu interativo
let opcao = -1;
// 06 Variável para guardar o herói escolhido
let heroiEscolhido = null;
// 06 Inimigos da jornada
const fiscal = new Inimigo_1.FiscalPrecos();
const operador = new OperadorOfertas_1.OperadorOfertas();
const balrog = new BalrogBoleto_1.BalrogBoleto();
// 06 Controle do progresso da jornada
let progresso = 0;
// 07 Inimigo atual da jornada
let inimigoAtual = fiscal;
while (opcao != 0) {
    console.log("\n================================");
    console.log("O SENHOR DOS MERCADOS II");
    console.log("As Duas Redes");
    console.log("================================");
    console.log("1 - Ver Sociedade");
    console.log("2 - Escolher herói");
    console.log("3 - Enfrentar inimigo");
    console.log("4 - Ver jornada");
    console.log("0 - Sair");
    opcao = readline.questionInt("Escolha uma opcao: ");
    switch (opcao) {
        case 1:
            console.log("=== SOCIEDADE DO SEU ZÉ ===");
            for (const heroi of Sociedade) {
                heroi.exibirStatus();
            }
            break;
        case 2:
            console.log("====== ESCOLHER HERÓI ======");
            console.log("1 - Seu Zé");
            console.log("2 - Fredo");
            console.log("3 - Diegolas");
            console.log("4 - Samuel");
            let escolha = readline.questionInt("Escolha seu heroi: ");
            if (escolha == 1) {
                heroiEscolhido = Ze;
            }
            else if (escolha == 2) {
                heroiEscolhido = fredoo;
            }
            else if (escolha == 3) {
                heroiEscolhido = diegoolas;
            }
            else if (escolha == 4) {
                heroiEscolhido = samueel;
            }
            else {
                console.log("Herói inválido!");
                break;
            }
            console.log(`Você escolheu: ${heroiEscolhido.nome}`);
            heroiEscolhido.exibirStatus();
            break;
        case 3:
            // Verifica se o jogador escolheu um herói
            if (heroiEscolhido == null) {
                console.log("Escolha um herói primeiro!");
                break;
            }
            // Verifica se o herói está vivo
            if (!heroiEscolhido.estaVivo()) {
                console.log("Seu herói está derrotado!");
                break;
            }
            // 07 Seleciona o inimigo conforme o progresso
            if (progresso == 0) {
                inimigoAtual = fiscal;
            }
            else if (progresso == 1) {
                inimigoAtual = operador;
            }
            else if (progresso == 2) {
                inimigoAtual = balrog;
            }
            else {
                console.log("Todos os inimigos foram derrotados!");
                break;
            }
            // Verifica se o inimigo está vivo
            if (!inimigoAtual.estaVivo()) {
                console.log("Este inimigo já foi derrotado!");
                break;
            }
            console.log("====== ENFRENTAR INIMIGO ======");
            console.log(`Herói: ${heroiEscolhido.nome}`);
            console.log(`Inimigo: ${inimigoAtual.nome}`);
            // 06 Menu de combate
            let opcaoCombate = -1;
            while (opcaoCombate != 0 &&
                heroiEscolhido.estaVivo() &&
                inimigoAtual.estaVivo()) {
                console.log("\n====== MENU DE COMBATE ======");
                console.log("1 - Atacar");
                console.log("2 - Habilidade especial");
                console.log("3 - Ver status");
                console.log("0 - Voltar");
                opcaoCombate = readline.questionInt("Escolha uma opcao: ");
                switch (opcaoCombate) {
                    case 1:
                        // Herói ataca o inimigo
                        heroiEscolhido.atacar(inimigoAtual);
                        // Contra-ataque do inimigo
                        if (inimigoAtual.estaVivo()) {
                            console.log("\n=== CONTRA-ATAQUE ===");
                            inimigoAtual.atacar(heroiEscolhido);
                        }
                        break;
                    case 2:
                        // Verifica a classe do herói escolhido
                        if (heroiEscolhido instanceof Guerreiro_1.Guerreiro) {
                            heroiEscolhido.usarHabilidadeEspecial(inimigoAtual);
                        }
                        else if (heroiEscolhido instanceof Arqueiro_1.Arqueiro) {
                            heroiEscolhido.usarHabilidadeEspecial(inimigoAtual);
                        }
                        else if (heroiEscolhido instanceof Guardiao_1.Guardiao) {
                            heroiEscolhido.curarAliado(heroiEscolhido);
                        }
                        // Contra-ataque do inimigo
                        if (inimigoAtual.estaVivo()) {
                            console.log("\n=== CONTRA-ATAQUE ===");
                            inimigoAtual.atacar(heroiEscolhido);
                        }
                        break;
                    case 3:
                        console.log("=== STATUS DO HERÓI ===");
                        heroiEscolhido.exibirStatus();
                        console.log("=== STATUS DO INIMIGO ===");
                        inimigoAtual.exibirStatus();
                        break;
                    case 0:
                        console.log("Voltando ao menu principal!");
                        break;
                    default:
                        console.log("Opção inválida!");
                        break;
                }
            }
            // Verifica o resultado do combate
            if (!inimigoAtual.estaVivo()) {
                console.log("Parabéns! Você derrotou o inimigo!");
                progresso = progresso + 1;
            }
            else if (!heroiEscolhido.estaVivo()) {
                console.log("Você foi derrotado pelo inimigo!");
            }
            break;
        case 4:
            console.log("====== PROGRESSO DA JORNADA ======");
            console.log(`Inimigos derrotados: ${progresso}/3`);
            if (progresso == 0) {
                console.log(`Próximo inimigo: ${fiscal.nome}`);
            }
            else if (progresso == 1) {
                console.log(`Próximo inimigo: ${operador.nome}`);
            }
            else if (progresso == 2) {
                console.log(`Próximo inimigo: ${balrog.nome}`);
            }
            else if (progresso == 3) {
                console.log("Jornada concluída!");
            }
            break;
        case 0:
            console.log("Obrigado por jogar!");
            break;
        default:
            console.log("Opção inválida!");
            break;
    }
}
