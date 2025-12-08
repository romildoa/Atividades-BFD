class Carro {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    detalhes() {
        return `Marca: ${this.marca}, modelo: ${this.modelo}, ano: ${this.ano}.`
    }
}

const carro1 = new Carro('Chevrolet', 'Onix', 2024);
const carro2 = new Carro('VW', 'Gol', 2015);

console.log(carro1.detalhes());
console.log(carro2.detalhes());