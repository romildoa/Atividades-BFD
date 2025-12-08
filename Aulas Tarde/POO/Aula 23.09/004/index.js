class ContaBancaria {
    #saldo = 0;

    constructor(saldoInicial) {
        this.#saldo = saldoInicial;
    }

    depositar(valor) {
        if (valor <= 0) {
            throw new Error('Valor de depósito deve ser positivo.');
        }
    this.#saldo += valor;
        console.log(`Depósito de R$${valor} realizado. Novo saldo: R$${this.#saldo}`);
    }

    sacar(valor) {
        if (valor > this.#saldo) {
            throw new Error('Saldo insuficiente para saque.');
        }
        this.#saldo -= valor;
        console.log(`Saque de R$${valor} realizado. Novo saldo: R$${this.#saldo}`);
    }

    consultarSaldo() {
        return `Saldo atual: R$${this.#saldo}`;
    }
}

const conta = new ContaBancaria(100);
conta.sacar(30);
console.log(conta.consultarSaldo());