// Selecionamos o botão pelo ID que demos no HTML
const botao = document.getElementById('btnInterativo');

// Adicionamos um evento de "Escuta" para o clique
botao.addEventListener('click', function() {
    
    // 1. Efeito de Mensagem
    alert("🚀 Parabéns! Você acaba de ganhar um cupom de 30% de desconto: CYAN30");

    // 2. Mudança Visual: Vamos mudar a cor de fundo do cabeçalho
    const hero = document.querySelector('.hero');
    hero.style.border = "5px solid cyan";
    
    // 3. Mudar o texto do botão
    botao.innerText = "OFERTA ATIVADA!";
    botao.style.backgroundColor = "#fff";
    botao.style.color = "cyan";

    console.log("O usuário interagiu com o site!");
});

// Efeito suave ao rolar a página (Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
