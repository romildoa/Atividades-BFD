const paragrafo = document.querySelector('#mudar-cor');
const btn = document.getElementById('btn-mudar-cor');

btn.addEventListener('click', () => {
    const novaCor = 'red';

    paragrafo.style.color = novaCor;
});