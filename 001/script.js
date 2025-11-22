// 1. Selecionar os elementos do DOM

// Selecione o input de texto usando seu ID
const inputTarefa = document.getElementById('nova-tarefa');

// Selecione o botão "Adicionar" usando seu ID
const botaoAdicionar = document.getElementById('btn-adicionar');

// Selecione a lista <ul> onde as tarefas serão mostradas
const listaTarefas = document.getElementById('lista-de-tarefas');


// 2. Adicionar um evento de clique ao botão

// Use o método addEventListener para 'escutar' o evento 'click' no botão
botaoAdicionar.addEventListener('click', function() {
    
    // Obtenha o valor (o texto) do input
    const textoTarefa = inputTarefa.value;

    // Verifique se o input não está vazio
    if (textoTarefa !== '') {
        
        // Crie um novo elemento de lista <li>
        const novaLi = document.createElement('li');

        // Adicione o texto do input ao novo elemento <li>
        novaLi.textContent = textoTarefa;
        
        // Adicione o novo elemento <li> à lista <ul> existente
        listaTarefas.appendChild(novaLi);

        // Limpe o input de texto após adicionar a tarefa
        inputTarefa.value = '';
    } else {
        // Opcional: dê um alerta ao usuário se o input estiver vazio
        alert('Por favor, digite uma tarefa!');
    }
});