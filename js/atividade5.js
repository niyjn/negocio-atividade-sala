
const botao = document.getElementById('botaoAdicionar');
const input = document.getElementById('inputTexto');
const lista = document.getElementById('lista');

let items = JSON.parse(localStorage.getItem('todoItems')) || [];

function saveItems() {
    localStorage.setItem('todoItems', JSON.stringify(items));
}

function renderList() {
    lista.innerHTML = '';
    items.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = item.text;
        if (item.concluded) li.classList.add('concluido');

        const botaoConcluir = document.createElement('button');
        botaoConcluir.textContent = 'Concluir';
        botaoConcluir.addEventListener('click', () => {
            item.concluded = !item.concluded;
            saveItems();
            renderList();
        });

        li.appendChild(botaoConcluir);
        lista.appendChild(li);
    });
}

renderList();

botao.addEventListener('click', () => {
    const texto = input.value.trim();
    if (texto) {
        items.push({ text: texto, concluded: false });
        saveItems();
        renderList();
        input.value = '';
    }
});

