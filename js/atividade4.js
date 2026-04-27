
const botao = document.getElementById('botaoAdicionar');
const input = document.getElementById('inputTexto');
const lista = document.getElementById('lista');

botao.addEventListener('click', () => {
    const texto = input.value.trim();
    if (texto) {
        const li = document.createElement('li');
        li.textContent = texto;

        const botaoRemover = document.createElement('button');

        botaoRemover.textContent = 'Concluir';

        botaoRemover.addEventListener('click', () => {
            li.classList.toggle('concluido');
        });

        li.appendChild(botaoRemover);

        lista.appendChild(li);
        input.value = '';
    }
});

