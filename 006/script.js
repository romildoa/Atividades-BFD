class Funcionario {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }

    descricao() {
        return `Funcionario: ${this.nome}, salário: ${this.salario}`;
    }
}

class Gerente extends Funcionario {
    constructor(nome, salario, departamento) {
        super(nome, salario);
        this.departamento = departamento;
    }

    descricao() {
        return `Funcionario: ${this.nome}, salário: ${this.salario}, departamento: ${this.departamento}`;
    }
}

const func1 = new Funcionario('Ze', 2500);
const ger1 = new Gerente('Joseph', 5000, 'Gerencia');

console.log(func1.descricao());
console.log(ger1.descricao());