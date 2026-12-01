"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guardiao = void 0;
const Personagem_1 = require("./Personagem");
// 05 implementei a interface Curavel
class Guardiao extends Personagem_1.Personagem {
    constructor(nome) {
        super(nome, 180, 180, 15, 25);
        this.protecaoExtra = 10;
        // Adiciona a proteção extra na defesa
        this.defesa = this.defesa + this.protecaoExtra;
    }
    atacar(inimigo) {
        if (!this.estaVivo() || !inimigo.estaVivo()) {
            console.log("Ataque não permitido!");
            return;
        }
        // 07 Calcula o dano considerando a defesa do inimigo
        const dano = Math.max(0, this.ataque + 5 - inimigo.defesa);
        console.log(`${this.nome} atacou com seu escudo!`);
        inimigo.receberDano(dano);
    }
    // 05
    curarAliado(alvo) {
        if (!this.estaVivo()) {
            console.log(`${this.nome} não pode curar porque está derrotado!`);
            return;
        }
        alvo.curar(20);
    }
}
exports.Guardiao = Guardiao;
