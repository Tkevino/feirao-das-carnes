// dados.js - Base de dados do Feirão das Carnes
// SEM BANCO DE DADOS - Apenas um objeto JS para automação.

const cardapioCortes = {
    traseiro: [
        { codigo: "1",   nome: "Fraldinha",           preco: 42.00 },
        { codigo: "2",   nome: "Ponta de Agulha",     preco: 25.99 },
        { codigo: "3",   nome: "File mignon",         preco: 70.00 },
        { codigo: "4",   nome: "Capa contra filé",    preco: 46.00 },
        { codigo: "5",   nome: "Contra filé",         preco: 48.00 },
        { codigo: "5.1", nome: "Bisteca",             preco: 38.00 },
        { codigo: "6",   nome: "Patinho",             preco: 44.00 },
        { codigo: "7",   nome: "Alcatra",             preco: 48.00 },
        { codigo: "8",   nome: "Chã de fora",         preco: 42.00 },
        { codigo: "9",   nome: "Coxão mole",          preco: 48.00 },
        { codigo: "10",  nome: "Lombo paulista",      preco: 42.00 }, // Corrigido Largato para Lombo Paulista conforme sua instrução
        { codigo: "11",  nome: "Musculo",             preco: 32.00 },
        { codigo: "11.1",nome: "Chambaril Traseiro",   preco: 24.00 }, // Adicionado conforme solicitação
        // Maminha (12) não está numerada no desenho principal da imagem, então eu a pulei para a interação direta com o mapa.
        { codigo: "13",  nome: "Picanha",             preco: 65.00 },
        { codigo: "14",  nome: "Rabada",              preco: 30.00 }
    ],
    dianteiro: [
        { codigo: "15",   nome: "Pescoço",             preco: 28.00 },
        { codigo: "16",   nome: "Acem",                preco: 29.00 },
        { codigo: "17",   nome: "Braço",               preco: 18.00 },
        { codigo: "18",   nome: "Paleta",              preco: 28.99 },
        { codigo: "19",   nome: "Peito",               preco: 28.00 },
        { codigo: "20",   nome: "Carne moida",         preco: 32.00 }, // Corrigido Moída para Carne Moída
        { codigo: "20.1", nome: "Chambaril Dianteiro", preco: 24.00 },
        { codigo: "21",   nome: "Cupim",               preco: 40.00 }
    ]
};