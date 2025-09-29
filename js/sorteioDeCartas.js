 let personagem = [
     {
        nome: "Rick C-137",
        img: "./imagens/cartas/RickC-137.png",
        habilidade: 100,
        ignorancia: 10,
        influencia: 96,
        inteligencia: 100,
        armas: 99
     },{
      nome: "Evil Morty",
      img: "./imagens/cartas/EvilMorty.png",
      habilidade: 100,
      ignorancia: 5,
      influencia: 97,
      inteligencia: 100,
      armas: 99
     },{
      nome: "Rick Prime",
      img: "./imagens/cartas/RickPrime.png",
      habilidade: 100,
      ignorancia: 2,
      influencia: 99,
      inteligencia: 100,
      armas: 100
     },{
        nome: "Presidente",
      img: "./imagens/cartas/Presidente.png",
      habilidade: 80,
      ignorancia: 65,
      influencia: 98,
      inteligencia: 72,
      armas: 95
     },{
      nome: "Beth Espacial",
      img: "./imagens/cartas/bethEspacial.png",
      habilidade: 88,
      ignorancia: 40,
      influencia: 90,
      inteligencia: 76,
      armas: 85
     },{
      nome: "Zeus",
      img: "./imagens/cartas/Zeus.png",
      habilidade: 85,
      ignorancia: 80,
      influencia: 60,
      inteligencia: 25,
      armas: 92
     },{
      nome: "Krombopulos",
      img: "./imagens/cartas/Krombopulos.png",
      habilidade: 92,
      ignorancia: 75,
      influencia: 30,
      inteligencia: 60,
      armas: 88
     },{
      nome: "Bunda Cagada",
      img: "./imagens/cartas/BundaCagada.png",
      habilidade: 78,
      ignorancia: 50,
      influencia: 10,
      inteligencia: 70,
      armas: 5
     },{
      nome: "Zerry",
      img: "./imagens/cartas/ZerryC-131.png",
      habilidade: 84,
      ignorancia: 85,
      influencia: 5,
      inteligencia: 45,
      armas: 40
     },{
      nome: "Summer C-137",
      img: "./imagens/cartas/SummerC-137.png",
      habilidade: 82,
      ignorancia: 42,
      influencia: 35,
      inteligencia: 74,
      armas: 70
     } 
]

//Mesa 
const gridCards = document.querySelector('.grid-cards');

// Adicionar os event listeners
function setupCardEvents(){
  const cards = document.querySelectorAll('.character-card');
  
  cards.forEach((card, index) => {
    // Adiciona o nome do personagem como data attribute
    if (index < personagem.length) {
      card.dataset.characterName = personagem[index].nome;
    }
    
    // Adiciona o evento de clique
    card.addEventListener('click', () => {
      moveToPlayerCombat(card);
    });
  });
}


// Adicionar event listeners para as cartas quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    setupCardEvents(); // Chama nossa nova função
});

// Variável para guardar os dados da carta do jogador para o combate
let cartaAtualJogador; 

function moveToPlayerCombat(cardElement) {
    // 1. LER A ETIQUETA (DATA ATTRIBUTE)
    const characterName = cardElement.dataset.characterName;

    // 2. ENCONTRAR O OBJETO NO ARRAY USANDO O NOME
    cartaAtualJogador = personagem.find(char => char.nome === characterName);

    // Se não encontrar a carta (por segurança), interrompe a função
    if (!cartaAtualJogador) {
        console.error("Personagem não encontrado no baralho:", characterName);
        return;
    }

    // --- O resto da sua função continua igual ---

    // Pegar o src da imagem da carta clicada
    const imgSrc = cardElement.querySelector('img').src;
    
    // Encontrar a área do player na arena de combate
    const playerCardArea = document.querySelector('.player-card img');
    
    // Trocar a imagem na área de combate do player
    playerCardArea.src = imgSrc;
    
    // (Opcional, mas bom) Limpar a classe 'selected' de outras cartas antes de adicionar a nova
    document.querySelectorAll('.character-card.selected').forEach(c => c.classList.remove('selected'));

    // Adicionar classe de selecionada
    cardElement.classList.add('selected'); 
    
    // AGORA TEMOS ACESSO TOTAL AOS ATRIBUTOS!
    console.log('Carta movida para combate:', cartaAtualJogador.nome);
    console.log('Atributos:', cartaAtualJogador);
}

// Função para resetar o combate (opcional)
function resetCombat() {
    // Restaurar todas as cartas da mesa
    const cards = document.querySelectorAll('.character-card');
    cards.forEach(card => {
        card.classList.remove('selected');
    });
    
    // Resetar área de combate do player
    const playerCardArea = document.querySelector('.player-card img');
    playerCardArea.src = './imagens/cartas/card-front-10.webp'; // carta padrão
    
    const playerCard = document.querySelector('.player-card');
    playerCard.style.boxShadow = 'none';
}