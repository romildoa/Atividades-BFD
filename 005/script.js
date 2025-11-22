const entrada = document.querySelector('input');
const btnAdicionar = document.querySelector('#btn-adicionar');
const lista = document.querySelector('ul');
const btnRemover = document.querySelector('#btn-remover');

btnAdicionar.addEventListener('click', function () {
    const novoItem = document.createElement('li');
    const valorDigitado = entrada.value;
    novoItem.textContent = valorDigitado;
    lista.appendChild(novoItem);
});

btnRemover.addEventListener('click', () => {
    const itensDaLista = lista.children;

    if (itensDaLista.length > 0) {
        const ultimoItem = itensDaLista[itensDaLista.length - 1];

        lista.removeChild(ultimoItem);
    }
});