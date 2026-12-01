"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Arqueiro = void 0;
const Personagem_1 = require("./Personagem");
// 05 adicionei o implements HabilidadeEspecial
class Arqueiro extends Personagem_1.Personagem {
    constructor(nome) {
        super(nome, 100, 100, 30, 8);
        this.precisao = 15;
    }
    atacar(inimigo) {
        if (!this.estaVivo() || !inimigo.estaVivo()) {
            console.log("Ataque não permitido!");
            return;
        }
        // 07 Calcula o dano considerando a defesa do inimigo
        const dano = Math.max(0, this.ataque + this.precisao - inimigo.defesa);
        console.log(`${this.nome} disparou uma flecha!`);
        inimigo.receberDano(dano);
    }
    // 05
    usarHabilidadeEspecial(inimigo) {
        if (!this.estaVivo() || !inimigo.estaVivo()) {
            console.log("Ataque não permitido!");
            return;
        }
        const dano = Math.max(0, this.ataque + this.precisao + 15 - inimigo.defesa);
        console.log(`${this.nome} utilizou a Chuva de Flechas!`);
        inimigo.receberDano(dano);
    }
}
exports.Arqueiro = Arqueiro;
