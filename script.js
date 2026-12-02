const canvas = document.getElementById("jogo");
const ctx = canvas.getContext("2d");

const elementoPts = document.getElementById("pontuacao");
const elementoVidas = document.getElementById("vidas");
const botaoReiniciar = document.getElementById("reiniciar");

let pontuacao = 0;
let vidas = 3;
let jogoAtivo = true;
let velocidade = 3;

let personagem = {
    x: canvas.width / 2 - 60,
    y: canvas.height - 20,
    largura: 120,
    altura: 20,
    velocidade: 21
}

let itens = [];

document.addEventListener("keydown", function (event) {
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
        x: Math.random() * (canvas.width - 30),
        y: 0,
        largura: 30,
        altura: 30,
        velocidade: velocidade,
        perigoso: perigoso
    };

    itens.push(item);

}

function desenharPersonagem() {
    ctx.fillStyle = "brown";
    ctx.fillRect(personagem.x, personagem.y, personagem.largura, personagem.altura);
}

function desenharitens() {
    for (let item of itens) {
        if (item.perigoso) {
            ctx.fillStyle = "red";
        } else {
            ctx.fillStyle = "green";
        }
        ctx.fillRect(item.x, item.y, item.largura, item.altura);
    }
}

function atualizaritens() {

    for (let i = itens.length - 1; i >= 0; i--) {

        let item = itens[i];

        item.y += item.velocidade;

        let colisao =
            personagem.x < item.x + item.largura &&
            personagem.x + personagem.largura > item.x &&
            personagem.y < item.y + item.altura &&
            personagem.y + personagem.altura > item.y;

        if (colisao) {
            if (item.perigoso) {

                vidas--;

                elementoVidas.textContent = vidas;

                if (vidas === 0) {
                    encerrarJogo();
                }
            } else {
                pontuacao++;
                elementoPts.textContent = pontuacao;
            }
            itens.splice(i, 1);
        }

        else if (item.y > canvas.height) {
            if (!item.perigoso) {
                vidas--;
                elementoVidas.textContent = vidas;

                if (vidas === 0) {
                    encerrarJogo();
                }
            }

            itens.splice(i, 1);
        }

    }

}

function encerrarJogo() {
    jogoAtivo = false;
}

function desenharFimDeJogo() {
    ctx.fillStyle = "black";
    ctx.font = "40px Arial";
    ctx.fillText("FIM DE JOGO", 170, 200);
    ctx.font = "20px Arial";
    ctx.fillText("Pontuação: " + pontuacao, 220, 240);
}

let contador = 0;

function atualizarJogo() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (jogoAtivo) {
        contador += 20;
        if (contador >= 900) {
            criarItem();
            contador = 0;
        }
        atualizaritens();
        desenharPersonagem();
        desenharitens();
    } else {
        desenharFimDeJogo();
    }
}

setInterval(atualizarJogo, 20);

botaoReiniciar.addEventListener("click", function () {
    pontuacao = 0;
    vidas = 3;
    velocidade = 3;
    jogoAtivo = true;
    contador = 0;
    itens = [];
    personagem.x = (canvas.width - personagem.largura) / 2;
    elementoPts.textContent = 0;
    elementoVidas.textContent = 3;
});
