// 1. Encontrar o botão na página
const botao = document.getElementById('meuBotao');

// 2. Criar uma função que acontece quando clicamos
botao.addEventListener('click', function() {
    // Exibe um alerta na tela
    alert('Parabéns! Você acaba de interagir com seu primeiro código JavaScript! 🚀');
    
    // Muda a cor do fundo da página para uma cor aleatória
    document.body.style.backgroundColor = "mediumseagreen";
    
    // Muda o texto do botão
    botao.innerText = "Clicado!";
});