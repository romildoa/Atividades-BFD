"use strict";
class Calculadora {
    soma(a, b) {
        return a + b;
    }
    subtracao(a, b) {
        return a - b;
    }
    multiplicacao(a, b) {
        return a * b;
    }
    divisao(a, b) {
        if (b === 0) {
            throw new Error('Erro, divisão por zero ñ é permitido.');
        }
        return a / b;
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const calculadora = new Calculadora();
    const num1Input = document.querySelector('.input-numero1');
    const num2Input = document.querySelector('.input-numero2');
    const operacaoSelect = document.getElementById('operacao');
    const btnCalcular = document.querySelector('.btn-calcular');
    const resultadoSpan = document.querySelector('.resultado');
    if (btnCalcular) {
        btnCalcular.addEventListener('click', () => {
            try {
                const num1 = +num1Input.value;
                const num2 = +num2Input.value;
                const operacao = operacaoSelect.value;
                let resultado;
                if (isNaN(num1) || isNaN(num2)) {
                    resultadoSpan.textContent = "Por favor, insira apenas números.";
                    return;
                }
                switch (operacao) {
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
            }
            catch (error) {
                if (error instanceof Error) {
                    resultadoSpan.textContent = `Erro: ${error.message}`;
                }
                else {
                    resultadoSpan.textContent = 'Erro desconhecido.';
                }
            }
        });
    }
});
