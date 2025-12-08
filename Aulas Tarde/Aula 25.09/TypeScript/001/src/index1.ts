class Pessoa {
    nome: string;
    idade: number;

    constructor(nome: string, idade:number) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar(): string {
        return `Olá, meu nome é: ${this.nome} e tenho ${this.idade} anos.`;
    }
}

const pessoa1 = new Pessoa('Jose', 26);
console.log(pessoa1.apresentar());