import { Personagem } from "../Personagem";

export interface HabilidadeEspecial {
    usarHabilidadeEspecial(inimigo:Personagem):void;
}