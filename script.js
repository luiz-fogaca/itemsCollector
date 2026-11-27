const canvas = document.getElementById("jogo");
const ctx = canvas.getContext("2d");

const elementoPts = document.getElementById("pontuacao");
const elementoVidas = document.getElementById("vidas");
const botaoReiniciar = document.getElementById("reiniciar");

let pontuacao = 0;
let vidas = 0;
let jogoAtivo = true;
let velocidade = 2;

let personagem = {
    x: canvas.width/2 - 25,
    y: canvas.height - 40,
    largura: 50,
    altura: 40,
    velocidade: 20
}

let items = [];