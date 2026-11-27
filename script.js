const canvas = document.getElementById("jogo");
const ctx = canvas.getContext("2d");

const elementoPts = document.getElementById("pontuacao");
const elementoVidas = document.getElementById("vidas");
const botaoReiniciar = document.getElementById("reiniciar");

let pontuacao = 0;
let vidas = 0;
let jogoAtivo = true;
let velocidade = 2;