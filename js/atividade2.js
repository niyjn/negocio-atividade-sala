
const botaoTexto = document.getElementById('botaoTexto');
const botaoCor = document.getElementById('botaoCor');
const paragrafo = document.getElementById('texto');

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const cores = ['red', 'green', 'blue', 'yellow', 'purple', 'orange'];

botaoCor.addEventListener('click', () => {
    const corAleatoria = cores[getRandomInt(0, cores.length - 1)];
    document.body.style.backgroundColor = corAleatoria;
});

botaoTexto.addEventListener('click', () => {
    paragrafo.textContent = 'Texto Alterado';
});
