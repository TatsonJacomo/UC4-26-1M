import { Personagem } from "./Personagem";
// 05 importei a interface HabilidadeEspecial
import { HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";
// 05 adicionei o implements HabilidadeEspecial
export class Arqueiro extends Personagem implements HabilidadeEspecial {

    precisao: number;

    constructor(nome: string) {
        super(nome, 100, 100, 30, 8);

        this.precisao = 15;
    }


    atacar(inimigo:Personagem):void {

    if (!this.estaVivo() || !inimigo.estaVivo()) {
        console.log("Ataque não permitido!")
        return
    }

    const dano = this.ataque + this.precisao

    console.log(`${this.nome} disparou uma flecha!`)

    inimigo.receberDano(dano)
}

// 05 
usarHabilidadeEspecial():void {
    console.log(`${this.nome} utilizou a Chuva de Flechas!`)
}

}