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

    const dano = this.ataque + this.forcaExtra

    console.log(`${this.nome} atacou com seu facão!`)

    inimigo.receberDano(dano)
}

// 05 equipar um item.
equipar(item:string):void {
    console.log(`${this.nome} equipou: ${item}`)
}
// 05 habilidade especial.
usarHabilidadeEspecial():void {
    console.log(`${this.nome} utilizou o Golpe do Facão!`)
}

}