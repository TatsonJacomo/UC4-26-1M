"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Persongem = void 0;
class Persongem {
    constructor(nome, vida, vidaMaxima, ataque, defesa) {
        this.nome = nome;
        this.vida = vida;
        this.vidaMaxima = vidaMaxima;
        this.ataque = ataque;
        this.defesa = defesa;
    }
    // Getter da vida atual
    getVida() {
        return this.vida;
    }
    // Getter da vida máxima
    getVidaMaxima() {
        return this.vidaMaxima;
    }
    // Receber dano
    receberDano(valor) {
        if (valor <= 0) {
            console.log("Valor de dano inválido!");
            return;
        }
        this.vida = Math.max(0, this.vida - valor);
        console.log(`${this.nome} recebeu ${valor} de dano!`);
    }
    //  método curar
    curar(valor) {
        if (valor <= 0) {
            console.log("Valor de Cura inválido!");
            return;
        }
        this.vida = Math.min(this.vidaMaxima, this.vida + valor);
        console.log(`${this.nome} recuperou a vida!`);
    }
    // Verificar se está vivo
    estaVivo() {
        return this.vida > 0;
    }
    // Crie um método exibirStatus() que mostre os atributos no terminal.
    exibirStatus() {
        console.log("==========================");
        console.log(`Nome: ${this.nome}`);
        console.log(`Vida: ${this.vida}`);
        console.log(`Vida Máxima: ${this.vidaMaxima}`);
        console.log(`Ataque: ${this.ataque}`);
        console.log(`Defesa: ${this.defesa}`);
        console.log("==========================");
    }
}
exports.Persongem = Persongem;
