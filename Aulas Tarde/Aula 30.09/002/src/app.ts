class Calculadora {
    public soma(a: number, b: number): number {
        return a + b;
    }

    public subtracao(a: number, b: number): number {
        return a - b;
    }

    public multiplicacao(a: number, b: number): number {
        return a * b;
    }

    public divisao(a: number, b: number): number {
        if (b === 0) {
            throw new Error('Erro, divisão por zero ñ é permitido.')
        }
        return a / b;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const calculadora = new Calculadora();

    const num1Input = document.querySelector('.input-numero1') as HTMLInputElement;
    const num2Input = document.querySelector('.input-numero2') as HTMLInputElement;
    const operacaoSelect = document.getElementById('operacao') as HTMLSelectElement;
    const btnCalcular = document.querySelector('.btn-calcular') as HTMLButtonElement;
    const resultadoSpan = document.querySelector('.resultado') as HTMLSpanElement;

    if (btnCalcular) {
        btnCalcular.addEventListener('click', () => {
            try {
                const num1: number = +num1Input.value;
                const num2: number = +num2Input.value;
                const operacao: string = operacaoSelect.value;
                let resultado: number;

                if (isNaN(num1) || isNaN(num2)) {
                    resultadoSpan.textContent = "Por favor, insira apenas números.";
                    return;
                }

                switch(operacao) {
                    case 'soma':
                        resultado = calculadora.soma(num1, num2);
                    break;
                    case 'subtracao':
                        resultado = calculadora.subtracao(num1, num2);
                    break;
                    case 'multiplicacao':
                        resultado = calculadora.multiplicacao(num1, num2);
                    break;
                    case 'divisao':
                        resultado = calculadora.divisao(num1, num2);
                    break;
                    default:
                        resultadoSpan.textContent = 'Operação ínvalida!';
                        return;
                }

                resultadoSpan.textContent = resultado.toString();

            } catch(error) {
                if (error instanceof Error) {
                    resultadoSpan.textContent = `Erro: ${error.message}`;
                } else {
                    resultadoSpan.textContent = 'Erro desconhecido.'
                }
            }
        });
    }
});