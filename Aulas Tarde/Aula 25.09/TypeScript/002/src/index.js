"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    nome;
    constructor(nome) {
        this.nome = nome;
    }
    falar() {
        return `Emitindo som.`;
    }
}
class Gato extends Animal {
    constructor(nome) {
        super(nome);
    }
    falar() {
        return `O gato está miando`;
    }
}
class Cachorro extends Animal {
    constructor(nome) {
        super(nome);
    }
    falar() {
        return `O cachorro está latindo`;
    }
}
const animal1 = new Cachorro('Cachorro');
const animal2 = new Gato('Gato');
const animal3 = new Animal('Animal');
const animais = [animal1.falar(), animal2.falar(), animal3.falar()];
console.log(animais);
//# sourceMappingURL=index.js.map