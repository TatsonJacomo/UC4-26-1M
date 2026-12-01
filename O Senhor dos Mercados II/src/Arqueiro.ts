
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

        // 07 Calcula o dano considerando a defesa do inimigo
        const dano = Math.max(0, this.ataque + this.precisao - inimigo.defesa)

        console.log(`${this.nome} disparou uma flecha!`)

        inimigo.receberDano(dano)
    }

    
// 05
usarHabilidadeEspecial(inimigo:Personagem):void {

    if (!this.estaVivo() || !inimigo.estaVivo()) {
        console.log("Ataque não permitido!")
        return
    }

    const dano = Math.max(0, this.ataque + this.precisao + 15 - inimigo.defesa)

    console.log(`${this.nome} utilizou a Chuva de Flechas!`)

    inimigo.receberDano(dano)
}

}
