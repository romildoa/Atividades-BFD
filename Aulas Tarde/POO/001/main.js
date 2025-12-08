class Biblioteca {
    constructor(nome) {
        this.nome = nome;
    }

    status() {

    }
}

class Livro extends Biblioteca {
    constructor(id, nome, autor, paginas, isDisponivel) {
        super(nome);
        this.id = id;
        this.autor = autor;
        this.paginas = paginas;
        this.isDisponivel = isDisponivel
    }
}

class Pessoa extends Biblioteca {
    constructor(id, nome, tipo) {
        super(nome);
        this.id = id;
        this.tipo = tipo;
    }
}

class Cliente extends Pessoa {
    constructor(id, nome, cpf, situacao) {
        super(id);
        this.nome = nome;
        this.cpf = cpf;
        this.situacao = situacao;
    }
}

class Funcionario extends Pessoa {
    constructor(id, nome, cargo) {
        super(id);
        this.nome = nome;
        this.cargo = cargo;
    }
}

const livro1 = new Livro(1, 'Nome', 'Autor', 120, 'sim');
const pessoa1 = new Pessoa(1, 'Pessoa1', 'Cliente');
const cliente1 = new Cliente(1, 'Cliente', 123456789, 'Em atraso');
const funcionario1 = new Funcionario(1, 'Funci', 'Bibliotecario');

console.log(livro1);
console.log(pessoa1);
console.log(cliente1);
console.log(funcionario1);