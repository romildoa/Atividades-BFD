class Saudacao {
    mensagemSaudacao: string;

    constructor(mensagem: string = 'Olá usuário!') {
        this.mensagemSaudacao = mensagem;
    }

    public saudar(nome?: string): string {
        return `${this.mensagemSaudacao} Seja bem vindo(a), ${nome}`;
    }
}

function saudacao(): void {
    const greeter = new Saudacao('Boas Vindas!');

    const btn = document.querySelector('.btn-saudar') as HTMLButtonElement;
    const inputNome = document.querySelector('.input') as HTMLInputElement;
    const textoResultado = document.querySelector('.texto-saudacao') as HTMLDivElement;

    btn.addEventListener('click', () => {
        const nomeUsuario = inputNome.value.trim();
        const textoSaudacao = greeter.saudar(nomeUsuario);

        textoResultado.textContent = textoSaudacao;
    });
}

window.addEventListener('load', saudacao);