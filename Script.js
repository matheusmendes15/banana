// Seleciona o botão pelo ID
const botao = document.getElementById('btnInterativo');

// Lista de dicas para aparecerem aleatoriamente
const dicas = [
    "Economize água: feche a torneira ao escovar os dentes!",
    "Reduza o plástico: use sacolas reutilizáveis.",
    "Energia: apague as luzes ao sair de um cômodo.",
    "Recicle: separe o lixo orgânico do reciclável."
];

// Função que acontece quando clica no botão
botao.addEventListener('click', () => {
    // Sorteia uma dica
    const dicaAleatoria = dicas[Math.floor(Math.random() * dicas.length)];
    
    // Mostra um alerta na tela
    alert("Dica de Sustentabilidade: " + dicaAleatoria);
    
    // Muda a cor do fundo do botão para mostrar que houve interação
    botao.style.backgroundColor = "#20b2aa"; 
});