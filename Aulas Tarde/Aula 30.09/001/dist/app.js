"use strict";
class Saudacao {
    constructor(mensagem = 'Olá usuário!') {
        this.mensagemSaudacao = mensagem;
    }
    saudar(nome) {
        return `${this.mensagemSaudacao} Seja bem vindo(a), ${nome}`;
    }
}
function saudacao() {
    const greeter = new Saudacao('Boas Vindas!');
    const btn = document.querySelector('.btn-saudar');
    const inputNome = document.querySelector('.input');
    const textoResultado = document.querySelector('.texto-saudacao');
    btn.addEventListener('click', () => {
        const nomeUsuario = inputNome.value.trim();
        const textoSaudacao = greeter.saudar(nomeUsuario);
        textoResultado.textContent = textoSaudacao;
    });
}
window.addEventListener('load', saudacao);
