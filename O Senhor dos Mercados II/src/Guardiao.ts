
import { Personagem } from "./Personagem";

// 05 adcionei a interface Curavel
import { Curavel } from "./interfaces/Curavel";

// 05 implementei a interface Curavel
export class Guardiao extends Personagem implements Curavel {

    protecaoExtra:number

    constructor(nome:string) {
        super(nome, 180, 180, 15, 25)

        this.protecaoExtra = 10

        // Adiciona a proteção extra na defesa
        this.defesa = this.defesa + this.protecaoExtra
    }

    atacar(inimigo:Personagem):void {

        if (!this.estaVivo() || !inimigo.estaVivo()) {
            console.log("Ataque não permitido!")
            return
        }

        // 07 Calcula o dano considerando a defesa do inimigo
        const dano = Math.max(0, this.ataque + 15 - inimigo.defesa)

        console.log(`${this.nome} atacou com seu escudo!`)

        inimigo.receberDano(dano)
    }

    // 05
    curarAliado(alvo:Personagem):void {

        if (!this.estaVivo()) {
            console.log(`${this.nome} não pode curar porque está derrotado!`);
            return;
        }

        alvo.curar(20);
    }

}
