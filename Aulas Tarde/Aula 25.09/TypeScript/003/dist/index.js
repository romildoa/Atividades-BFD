"use strict";
class Produto {
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
    desconto(porcentagem) {
        let valorDesconto = this.preco * (porcentagem / 100);
        return valorDesconto;
    }
}
const produto1 = new Produto('Churrasqueira', 200);
const produto2 = new Produto('PS5', 3800);
console.log(`O valor de descont é: ${produto1.desconto(10)}`);
console.log(`O valor de descont é: ${produto2.desconto(20)}`);
