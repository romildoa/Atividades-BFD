class Animal {
    nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    falar(): string {
        return `Emitindo som.`;
    }
}

class Gato extends Animal {
    constructor(nome: string) {
        super(nome);
    }

    falar(): string {
        return `O gato está miando`;
    }
}

class Cachorro extends Animal {
    constructor(nome: string) {
        super(nome);
    }

    falar(): string {
        return `O cachorro está latindo`;
    }
}

const animal1 = new Cachorro('Cachorro');
const animal2 = new Gato('Gato');
const animal3 = new Animal('Animal');
const animais = [animal1.falar(), animal2.falar(), animal3.falar()];

console.log(animais);