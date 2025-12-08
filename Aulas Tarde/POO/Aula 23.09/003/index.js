class Retangulo {
    constructor(largura, altura) {
        this.largura = largura;
        this.altura = altura;
    }

    area() {
        return `Área: ${this.largura * this.altura}`;
    }

    perimetro() {
        return `Perimetro: ${2 * (this.largura + this.altura)}`;
    }
}

const retangulo1 = new Retangulo(5, 3);
console.log(retangulo1.area());
console.log(retangulo1.perimetro());