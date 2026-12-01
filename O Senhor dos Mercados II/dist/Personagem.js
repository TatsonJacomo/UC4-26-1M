"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Personagem = void 0;
class Personagem {
    constructor(nome, vida, vidaMaxima, ataque, defesa) {
        this.nome = nome;
        this.vidaMaxima = vidaMaxima;
        this.ataque = ataque;
        this.defesa = defesa;
        // Impede que a vida inicial ultrapasse o limite
        this.vida = Math.max(0, Math.min(vida, vidaMaxima));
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
        if (valor < 0) {
            console.log("Valor de dano inválido!");
            return;
        }
        this.vida = Math.max(0, this.vida - valor);
        console.log(`${this.nome} recebeu ${valor} de dano!`);
    }
    // método curar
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
    // 04 Uma mesma opção do menu deve executar ataques diferentes, de acordo com o herói selecionado.
    atacar(inimigo) {
        if (!this.estaVivo()) {
            console.log(`${this.nome} está derrotado e não pode atacar!`);
            return;
        }
        if (!inimigo.estaVivo()) {
            console.log(`${inimigo.nome} já foi derrotado!`);
            return;
        }
        // 07 Calcula o dano considerando a defesa do inimigo
        const dano = Math.max(0, this.ataque - inimigo.defesa);
        console.log(`${this.nome} realizou um ataque!`);
        inimigo.receberDano(dano);
    }
}
exports.Personagem = Personagem;
