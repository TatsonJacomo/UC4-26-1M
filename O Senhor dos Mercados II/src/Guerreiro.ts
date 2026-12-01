
import { Personagem } from "./Personagem";

// 05 Importei as interfaces Equipavel e HabilidadesEspecial
import { Equipavel } from "./interfaces/Equipavel";
import { HabilidadeEspecial } from "./interfaces/HabilidadeEspecial";

// 05 implementei as interfaces Equipavel e HabilidadesEspecial
export class Guerreiro extends Personagem implements Equipavel, HabilidadeEspecial {

    forcaExtra:number

    constructor(nome:string) {
        super(nome, 150, 150, 25, 15)

        this.forcaExtra = 10
    }

    atacar(inimigo:Personagem):void {

        if (!this.estaVivo() || !inimigo.estaVivo()) {
            console.log("Ataque não permitido!")
            return
        }

        // 07 Calcula o dano considerando a defesa do inimigo
        const dano = Math.max(0, this.ataque + this.forcaExtra - inimigo.defesa)

        console.log(`${this.nome} atacou com seu facão!`)

        inimigo.receberDano(dano)
    }

// 05 equipar um item.
equipar(item:string):void {

    if (item == "Facão de Cortar Salame") {

        this.ataque = this.ataque + 10

        console.log(`${this.nome} equipou: ${item}`)
        console.log("Ataque aumentado em 10 pontos!")

    } else {

        console.log("Equipamento inválido!")

    }

}


// 05 habilidade especial.
usarHabilidadeEspecial(inimigo:Personagem):void {

    if (!this.estaVivo() || !inimigo.estaVivo()) {
        console.log("Ataque não permitido!")
        return
    }

    const dano = Math.max(0, this.ataque + this.forcaExtra + 20 - inimigo.defesa)

    console.log(`${this.nome} utilizou o Golpe do Facão!`)

    inimigo.receberDano(dano)
}

}
