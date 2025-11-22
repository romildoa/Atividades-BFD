const btn = document.getElementById('mudar-cor-fundo');
const corPagina = document.body;

btn.addEventListener('click', () => {
    const novaCor = 'purple';

    corPagina.style.backgroundColor = novaCor;
});