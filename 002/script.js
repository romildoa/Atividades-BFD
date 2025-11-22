document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-contar');
    const contador = document.getElementById('contador');

    let count = 0;
    btn.addEventListener('click', () => {
        count++;
        contador.textContent = count;
    });
});