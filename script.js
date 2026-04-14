// script.js - Lógica do Cardápio Interativo Feirão das Carnes

// --- Configuração das Coordenadas dos Overlays ---
// Estas coordenadas são porcentagens (0 a 100) da largura e altura da imagem.
// O script vai colocar o ponto de clique exatamente nestas posições na imagem do boi.
// Você pode ajustar estes valores se um ponto ficar desalinhado.
const coordenadas = {
    "1":   { x: 37, y: 44 }, // Fraldinha
    "2":   { x: 45, y: 41 }, // Ponta de Agulha
    "3":   { x: 33, y: 31 }, // File mignon
    "4":   { x: 53, y: 24 }, // Capa contra filé
    "5":   { x: 41, y: 24 }, // Contra filé
    "5.1": { x: 46, y: 24 }, // Bisteca
    "6":   { x: 28, y: 49 }, // Patinho
    "7":   { x: 31, y: 31 }, // Alcatra
    "8":   { x: 22, y: 40 }, // Chã de fora
    "9":   { x: 30, y: 38 }, // Coxão mole
    "10":  { x: 17, y: 38 }, // Lombo paulista (Largato)
    "11":  { x: 21, y: 59 }, // Musculo (traseiro)
    "13":  { x: 29, y: 22 }, // Picanha
    "14":  { x: 15, y: 38 }, // Rabada (posicionada sobre a cauda)
    "15":  { x: 63, y: 28 }, // Pescoço
    "16":  { x: 57, y: 28 }, // Acem
    "17":  { x: 57, y: 49 }, // Braço
    "18":  { x: 57, y: 38 }, // Paleta
    "19":  { x: 63, y: 38 }, // Peito
    "20":  { x: 57, y: 56 }, // Carne moida (no dianteiro)
    "20.1":{ x: 57, y: 64 }, // Chambaril Dianteiro
    "21":  { x: 57, y: 15 }  // Cupim
    // Nota: O código 11.1 (Chambaril Traseiro) não está no mapa, apenas na lista.
};

// --- Função para Gerar as Listas Textuais ---
function gerarListaCortes(quadrante, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return; // Segurança

    // Formata o preço como Real (R$ XX,XX)
    const formatadorPreco = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });

    // Cria os itens da lista
    quadrante.forEach(item => {
        const li = document.createElement('li');
        li.id = `item-${item.codigo}`; // Define um ID único para o JS encontrar e dar destaque

        const info = document.createElement('span');
        info.className = 'item-info';
        
        const codigo = document.createElement('span');
        codigo.className = 'item-codigo';
        codigo.textContent = item.codigo;
        
        const nome = document.createElement('span');
        nome.className = 'item-nome';
        nome.textContent = item.nome;

        info.appendChild(codigo);
        info.appendChild(nome);

        const preco = document.createElement('span');
        preco.className = 'item-preco';
        preco.textContent = formatadorPreco.format(item.preco);

        li.appendChild(info);
        li.appendChild(preco);
        container.appendChild(li);
    });
}

// --- Função para Criar os Overlays Clicáveis no Mapa ---
function criarOverlays() {
    const container = document.getElementById('mapa-overlays');
    if (!container) return; // Segurança

    for (const codigo in coordenadas) {
        const coord = coordenadas[codigo];
        const point = document.createElement('div');
        point.className = 'overlay';
        point.style.left = `${coord.x}%`;
        point.style.top = `${coord.y}%`;
        point.style.width = '2.5%';  // Ajuste o tamanho do ponto de clique se necessário
        point.style.height = '2.5%'; // Ajuste o tamanho do ponto de clique se necessário
        point.setAttribute('data-codigo', codigo); // Salva o código para identificação

        point.addEventListener('click', aoClicarNoMapa);
        container.appendChild(point);
    }
}

// --- Função de Lógica ao Clicar no Mapa ---
function aoClicarNoMapa(evento) {
    const overlayClicado = evento.target;
    const codigoCorte = overlayClicado.getAttribute('data-codigo');
    const itemLista = document.getElementById(`item-${codigoCorte}`);

    // Remove o destaque anterior de todos os itens
    document.querySelectorAll('li').forEach(li => li.classList.remove('destaque'));

    if (itemLista) {
        // Adiciona o destaque ao item correspondente na lista textual
        itemLista.classList.add('destaque');

        // Faz um scroll suave para o item na lista (muito útil em mobile)
        itemLista.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// --- Inicialização ao Carregar a Página ---
window.addEventListener('load', () => {
    // 1. Gera as listas usando os dados do dados.js
    gerarListaCortes(cardapioCortes.traseiro, 'lista-traseiro');
    gerarListaCortes(cardapioCortes.dianteiro, 'lista-dianteiro');
    
    // 2. Cria os pontos clicáveis sobre o mapa do boi
    criarOverlays();
});