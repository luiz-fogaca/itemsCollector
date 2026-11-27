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

document.addEventListener("keydown", function(event) {
    if (!jogoAtivo) {
        return;
    }

    if (event.key === "ArrowLeft") {
        personagem.x -= personagem.velocidade;
    }

    if (event.key === "ArrowRight") {
        personagem.x += personagem.velocidade;
    }

    if (personagem.x < 0) {
        personagem.x = 0;
    }

    if (personagem.x + personagem.largura > canvas.width) {
        personagem.x = canvas.width - personagem.largura;
    }
});

function criarItem() {

    const perigoso = Math.random() < 0.2;

    let item = {
        x: Math.random() * canvas.width,
        y: 0,
        largura: 30,
        altura: 30,
        velocidade: velocidade,
        perigoso: perigoso
    };

    itens.push(item);

}

function desenharPersonagem(){
    ctx.fillStyle = brown;
    ctx.fillRect(personagem.x, personagem.y - personagem.altura, personagem.largura, personagem.altura);
}

function desenharItens(){
    for (let item of items){
        if (item.perigoso) {
            ctx.fillStyle = red;
        } else {
            ctx.fillStyle = green;
        }
        ctx.fillRect(item.x, item.y - item.altura, item.largura, item.altura);
    }
}