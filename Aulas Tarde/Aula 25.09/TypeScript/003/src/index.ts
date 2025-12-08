class Produto {
    nome: string;
    preco: number;

    constructor(nome: string, preco: number) {
        this.nome = nome;
        this.preco = preco;
    }

    desconto(porcentagem: number): number {
        let valorDesconto: number = this.preco * (porcentagem / 100);
        return valorDesconto;
    }
}

const produto1 = new Produto('Churrasqueira', 200);
const produto2 = new Produto('PS5', 3800);
console.log(`O valor de descont é: ${produto1.desconto(10)}`);
console.log(`O valor de descont é: ${produto2.desconto(20)}`);