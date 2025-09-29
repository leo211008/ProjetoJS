const telaJogo = document.getElementById('telaJogo');
const mensagem = document.getElementById('mensagem');
const botaoJogador1 = document.getElementById('jogador1');
const botaoJogador2 = document.getElementById('jogador2');
const botaoIniciar = document.getElementById('iniciar');
const pontosJogador1 = document.getElementById('pontosJogador1');
const pontosJogador2 = document.getElementById('pontosJogador2');

let jogoAtivo = false;
let tempoEspera;
let placar1 = 0;
let placar2 = 0;

function iniciarJogo() {
    if (jogoAtivo) return;
    
    jogoAtivo = true;
    botaoIniciar.disabled = true;
    botaoJogador1.disabled = true;
    botaoJogador2.disabled = true;
    mensagem.textContent = "Aguardando a cor verde...";
    
    tempoEspera = Math.floor(Math.random() * 3000) + 2000;
    
    setTimeout(() => {
        if (jogoAtivo) {
            document.body.style.backgroundColor = '#00ff00';
            mensagem.textContent = "AGORA! Clique no seu botão!";
            botaoJogador1.disabled = false;
            botaoJogador2.disabled = false;
        }
    }, tempoEspera);
}

function verificarVencedor(jogador) {
    if (!jogoAtivo) return;
    
    jogoAtivo = false;
    botaoJogador1.disabled = true;
    botaoJogador2.disabled = true;
    
    if (jogador === 1) {
        placar1++;
        pontosJogador1.textContent = placar1;
        mensagem.textContent = "Jogador 1 venceu!";
    } else {
        placar2++;
        pontosJogador2.textContent = placar2;
        mensagem.textContent = "Jogador 2 venceu!";
    }
    
    setTimeout(() => {
        document.body.style.backgroundColor = '#808080';
        mensagem.textContent = "Clique em 'Iniciar Jogo' para jogar novamente!";
        botaoIniciar.disabled = false;
    }, 2000);
}

botaoIniciar.addEventListener('click', iniciarJogo);
botaoJogador1.addEventListener('click', () => verificarVencedor(1));
botaoJogador2.addEventListener('click', () => verificarVencedor(2));