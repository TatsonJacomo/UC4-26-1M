import * as readline from "readline-sync";
import { Personagem } from "./Personagem";
import { Guerreiro } from "./Guerreiro";
import { Guardiao } from "./Guardiao";
import { Arqueiro } from "./Arqueiro";
import { Equipavel } from "./interfaces/Equipavel";
import { FiscalPrecos } from "./Inimigo";
import { OperadorOfertas } from "./OperadorOfertas";
import { BalrogBoleto } from "./BalrogBoleto";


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

console.log("\n=== CURA ===")
seuZe.curar(30)
seuZe.exibirStatus()

console.log("\n=== TESTE DE VALORES NEGATIVOS ===")
seuZe.receberDano(-20)
seuZe.curar(-10)

console.log("\nEstá vivo?", seuZe.estaVivo())



// 03 Seu Zé, Diegolas e Samuel devem compartilhar uma base, mas funcionar como personagens diferentes.

let Ze = new Guerreiro("Seu Zé")
let fredoo = new Arqueiro("Fredo")
let diegoolas = new Guerreiro("Diegolas")
let samueel = new Guardiao("Samuel")

Ze.exibirStatus()
fredoo.exibirStatus()
diegoolas.exibirStatus()
samueel.exibirStatus()

// 04 Uma mesma opção do menu deve executar ataques diferentes, de acordo com o herói selecionado.
const inimigo = new Personagem(
    "Fiscal de Preços",
    200,
    200,
    15,
    5
)

// Coleção de personagens
let Sociedade:Personagem[] = [
    Ze,
    fredoo,
    diegoolas,
    samueel
]

// Todos executam o mesmo método
for (const heroi of Sociedade) {
    heroi.atacar(inimigo)
}

inimigo.exibirStatus()

// 05 Utilizando uma interface como tipo de parâmetro
function equiparHeroi(heroi:Equipavel, item:string):void {
    heroi.equipar(item)
}

// 05
console.log("=== TESTE DAS INTERFACES ===")

// Teste da interface Equipavel
equiparHeroi(Ze, "Facão de Cortar Salame")

// Teste da interface HabilidadeEspecial
Ze.usarHabilidadeEspecial(inimigo)
fredoo.usarHabilidadeEspecial(inimigo)

inimigo.exibirStatus()

// Teste da interface Curavel
Ze.receberDano(50)
samueel.curarAliado(Ze)

Ze.exibirStatus()

// 06 - Menu interativo

let opcao:number = -1
// 06 Variável para guardar o herói escolhido
let heroiEscolhido:Personagem | null = null
// 06 Inimigos da jornada
let fiscal = new FiscalPrecos()
let operador = new OperadorOfertas()
let balrog = new BalrogBoleto()
// 06 Controle do progresso da jornada
let progresso:number = 0

// 07 Inimigo atual da jornada
let inimigoAtual:Personagem = fiscal


while (opcao != 0) {

    console.log("\n================================")
    console.log("O SENHOR DOS MERCADOS II")
    console.log("As Duas Redes")
    console.log("================================")
    
    console.log("1 - Ver Sociedade")
    console.log("2 - Escolher herói")
    console.log("3 - Enfrentar inimigo")
    console.log("4 - Ver jornada")
    console.log("5 - Reiniciar jogo")
    console.log("0 - Sair")

    opcao = readline.questionInt("Escolha uma opcao: ")

    switch (opcao) {

        case 1:
            console.log("=== SOCIEDADE DO SEU ZÉ ===")
            for (const heroi of Sociedade) {
                heroi.exibirStatus()
            }
            break

        case 2:
            console.log("====== ESCOLHER HERÓI ======")
            console.log("1 - Seu Zé")
            console.log("2 - Fredo")
            console.log("3 - Diegolas")
            console.log("4 - Samuel")
            console.log("0 - Voltar")

            let escolha:number = readline.questionInt("Escolha seu heroi: ")

            let heroi:Personagem;

            if (escolha == 1) {
                heroi = Ze
            } else if (escolha == 2) {
                heroi = fredoo
            } else if (escolha == 3) {
                heroi = diegoolas
            } else if (escolha == 4) {
                heroi = samueel
            } else if (escolha == 0) {
                console.log("Voltando ao menu principal!")
                break
            } else {
                console.log("Herói inválido!")
                break
            }

            // Verifica se o herói está vivo
            if (!heroi.estaVivo()) {
                console.log("Este herói está derrotado!")
                console.log("Escolha outro personagem!")
                break
            }

            // Guarda o herói escolhido
            heroiEscolhido = heroi

            console.log(`Você escolheu: ${heroiEscolhido.nome}`)
            heroiEscolhido.exibirStatus();
            break

        case 3:
            // Verifica se o jogador escolheu um herói
            if (heroiEscolhido == null) {
                console.log("Escolha um herói primeiro!")
                break
            }
            // Verifica se o herói está vivo
            if (!heroiEscolhido.estaVivo()) {
                console.log("Seu herói está derrotado!")
                break
            }
            // 07 Seleciona o inimigo conforme o progresso
            if (progresso == 0) {
                inimigoAtual = fiscal
            } else if (progresso == 1) {
                inimigoAtual = operador
            } else if (progresso == 2) {
                inimigoAtual = balrog
            } else {
                console.log("Todos os inimigos foram derrotados!")
                break
            }

            // Verifica se o inimigo está vivo
            if (!inimigoAtual.estaVivo()) {
                console.log("Este inimigo já foi derrotado!")
                break
            }

            console.log("====== ENFRENTAR INIMIGO ======")
            console.log(`Herói: ${heroiEscolhido.nome}`)
            console.log(`Inimigo: ${inimigoAtual.nome}`)

            // 06 Menu de combate
            let opcaoCombate:number = -1

            while (
                opcaoCombate != 0 &&
                heroiEscolhido.estaVivo() &&
                inimigoAtual.estaVivo()
            ) {
                console.log("\n====== MENU DE COMBATE ======")
                console.log("1 - Atacar")
                console.log("2 - Habilidade especial")
                console.log("3 - Ver status")
                console.log("0 - Voltar")

                opcaoCombate = readline.questionInt("Escolha uma opcao: ")

                switch (opcaoCombate) {
                    case 1:
                        // Herói ataca o inimigo
                        heroiEscolhido.atacar(inimigoAtual)
                        // Contra-ataque do inimigo
                        if (inimigoAtual.estaVivo()) {
                            console.log("\n=== CONTRA-ATAQUE ===")
                            inimigoAtual.atacar(heroiEscolhido)
                        }
                        break

                    case 2:
                        // Verifica a classe do herói escolhido
                        if (heroiEscolhido instanceof Guerreiro) {
                            heroiEscolhido.usarHabilidadeEspecial(inimigoAtual)
                        } else if (heroiEscolhido instanceof Arqueiro) {
                            heroiEscolhido.usarHabilidadeEspecial(inimigoAtual)
                        } else if (heroiEscolhido instanceof Guardiao) {
                            heroiEscolhido.curarAliado(heroiEscolhido)
                        }

                        // Contra-ataque do inimigo
                        if (inimigoAtual.estaVivo()) {
                            console.log("\n=== CONTRA-ATAQUE ===")
                            inimigoAtual.atacar(heroiEscolhido)
                        }
                        break
                    case 3:
                        console.log("=== STATUS DO HERÓI ===")
                        heroiEscolhido.exibirStatus()

                        console.log("=== STATUS DO INIMIGO ===")
                        inimigoAtual.exibirStatus()
                        break
                    case 0:
                        console.log("Voltando ao menu principal!")
                        break
                    default:
                        console.log("Opção inválida!")
                        break
                }
            }
                // 08 Vai Verificar o resultado do combate
                if (!inimigoAtual.estaVivo()) {
                    console.log("Parabéns! Você derrotou o inimigo!")
                    progresso = progresso + 1
                    // 08 Vai Verificar se a jornada foi concluída
                    if (progresso == 3) {
                        console.log("\n========================================")
                        console.log("           JORNADA CONCLUÍDA!")
                        console.log("========================================")
                        console.log("O Balrog do Boleto foi derrotado!")
                        console.log("A Sociedade do Seu Zé venceu!")
                        console.log("O Servidor da Perdição foi destruído!")
                        console.log("Os mercados estão finalmente livres!")
                        console.log(`Herói da batalha final: ${heroiEscolhido.nome}`)
                        console.log(`Inimigos derrotados: ${progresso}/3`)
                        console.log("========================================")
                        console.log("          PARABÉNS, JOGADOR!")
                        console.log("========================================")
                    }
                } else if (!heroiEscolhido.estaVivo()) {
                    console.log("Você foi derrotado pelo inimigo!")
                    // 08 Verifica se todos os heróis foram derrotados
                    if (
                        !Ze.estaVivo() &&
                        !fredoo.estaVivo() &&
                        !diegoolas.estaVivo() &&
                        !samueel.estaVivo()
                    ) {
                        console.log("\n================================")
                        console.log("           GAME OVER");
                        console.log("================================")
                        console.log("A Sociedade do Seu Zé foi derrotada!")
                        console.log("O Servidor da Perdição não foi destruído!")
                        console.log(`Inimigos derrotados: ${progresso}/3`)
                        console.log("Reinicie o jogo para tentar novamente!")
                        console.log("================================")
                    } else {
                        console.log("Escolha outro herói para continuar!")
                    }
                }
            break

        case 4:
            console.log("====== PROGRESSO DA JORNADA ======")
            console.log(`Inimigos derrotados: ${progresso}/3`)

            if (progresso == 0) {
                console.log(`Próximo inimigo: ${fiscal.nome}`)
            } else if (progresso == 1) {
                console.log(`Próximo inimigo: ${operador.nome}`)
            } else if (progresso == 2) {
                console.log(`Próximo inimigo: ${balrog.nome}`)
            } else if (progresso == 3) {
                console.log("Jornada concluída!")
            }
            break
        
        // 08 Reiniciar o jogo
        case 5:
            // Recria os heróis
            Ze = new Guerreiro("Seu Zé")
            fredoo = new Arqueiro("Fredo")
            diegoolas = new Guerreiro("Diegolas")
            samueel = new Guardiao("Samuel")

            // Atualiza a sociedade
            Sociedade = [
                Ze,
                fredoo,
                diegoolas,
                samueel
            ]
            // Recria os inimigos
            fiscal = new FiscalPrecos()
            operador = new OperadorOfertas()
            balrog = new BalrogBoleto()

            // Reinicia o progresso
            progresso = 0

            // Reinicia a seleção dos personagens
            heroiEscolhido = null
            inimigoAtual = fiscal

            console.log("\n================================")
            console.log("JOGO REINICIADO COM SUCESSO!")
            console.log("Uma nova jornada começou!")
            console.log("================================")
            break
            
        case 0:
            console.log("Obrigado por jogar!")
            break
        default:
            console.log("Opção inválida!")
            break
    }
}
