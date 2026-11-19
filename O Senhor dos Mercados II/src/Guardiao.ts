import { Personagem } from "./Personagem";
// 05 adcionei a interface Curavel
import { Curavel } from "./interfaces/Curavel";
// 05 implementei a interface Curavel
export class Guardiao extends Personagem implements Curavel {

    protecaoExtra:number

    constructor(nome:string) {
        super(nome, 180, 180, 15, 25)

        this.protecaoExtra = 10
    }

    atacar(inimigo:Personagem):void {

    if (!this.estaVivo() || !inimigo.estaVivo()) {
        console.log("Ataque não permitido!")
        return
    }

    const dano = this.ataque + 5

    console.log(`${this.nome} atacou com seu escudo!`)

    inimigo.receberDano(dano)
}

// 05
curarAliado(alvo: Personagem): void {

    if (!this.estaVivo()) {
        console.log(`${this.nome} não pode curar porque está derrotado!`);
        return;
    }

    alvo.curar(20);
}

}