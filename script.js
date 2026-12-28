const canvas = document.getElementById("tela");
const ctx = canvas.getContext("2d");
const pontosEl = document.getElementById("pontos");
const recordeEl = document.getElementById("recorde");
const btnReiniciar = document.getElementById("btn-reiniciar");

const tamanhoGrade = 20;
const totalQuadrados = canvas.width / tamanhoGrade;

let cobra = [];
let direcao = { x: 0, y: 0 };
let proximaDirecao = { x: 0, y: 0 };
let comida = { x: 0, y: 0 };
let pontos = 0;
let recorde = localStorage.getItem("snakeRecorde") || 0;
let intervaloJogo = null;
let jogoRodando = false;

recordeEl.textContent = recorde;

function iniciarJogo() {
    cobra = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];
    direcao = { x: 1, y: 0 };
    proximaDirecao = { x: 1, y: 0 };
    pontos = 0;
    pontosEl.textContent = pontos;
    jogoRodando = true;

    gerarComida();

    if (intervaloJogo) clearInterval(intervaloJogo);
    intervaloJogo = setInterval(atualizarJogo, 110);
}

function gerarComida() {
    comida = {
        x: Math.floor(Math.random() * totalQuadrados),
        y: Math.floor(Math.random() * totalQuadrados)
    };

    // Garante que a comida não nasça em cima da cobra
    for (let parte of cobra) {
        if (parte.x === comida.x && parte.y === comida.y) {
            gerarComida();
            break;
        }
    }
}

function atualizarJogo() {
    if (!jogoRodando) return;

    direcao = proximaDirecao;

    const cabeca = {
        x: cobra[0].x + direcao.x,
        y: cobra[0].y + direcao.y
    };

    // Verifica colisão com as paredes
    if (
        cabeca.x < 0 ||
        cabeca.x >= totalQuadrados ||
        cabeca.y < 0 ||
        cabeca.y >= totalQuadrados
    ) {
        fimDeJogo();
        return;
    }

    // Verifica colisão com o próprio corpo
    for (let parte of cobra) {
        if (cabeca.x === parte.x && cabeca.y === parte.y) {
            fimDeJogo();
            return;
        }
    }

    cobra.unshift(cabeca);

    // Verifica se comeu a comida
    if (cabeca.x === comida.x && cabeca.y === comida.y) {
        pontos += 10;
        pontosEl.textContent = pontos;

        if (pontos > recorde) {
            recorde = pontos;
            recordeEl.textContent = recorde;
            localStorage.setItem("snakeRecorde", recorde);
        }

        gerarComida();
    } else {
        cobra.pop();
    }

    desenhar();
}

function desenhar() {
    // Limpa a tela
    ctx.fillStyle = "#11111b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Desenha a comida
    ctx.fillStyle = "#f38ba8";
    ctx.fillRect(
        comida.x * tamanhoGrade,
        comida.y * tamanhoGrade,
        tamanhoGrade - 2,
        tamanhoGrade - 2
    );

    // Desenha a cobra
    cobra.forEach((parte, index) => {
        ctx.fillStyle = index === 0 ? "#a6e3a1" : "#74c7ec";
        ctx.fillRect(
            parte.x * tamanhoGrade,
            parte.y * tamanhoGrade,
            tamanhoGrade - 2,
            tamanhoGrade - 2
        );
    });
}

function fimDeJogo() {
    jogoRodando = false;
    clearInterval(intervaloJogo);

    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Fim de Jogo!", canvas.width / 2, canvas.height / 2 - 10);

    ctx.font = "16px Arial";
    ctx.fillText("Clique em Reiniciar para jogar de novo", canvas.width / 2, canvas.height / 2 + 25);
}

document.addEventListener("keydown", (evento) => {
    const tecla = evento.key.toLowerCase();

    if ((tecla === "arrowup" || tecla === "w") && direcao.y === 0) {
        proximaDirecao = { x: 0, y: -1 };
    } else if ((tecla === "arrowdown" || tecla === "s") && direcao.y === 0) {
        proximaDirecao = { x: 0, y: 1 };
    } else if ((tecla === "arrowleft" || tecla === "a") && direcao.x === 0) {
        proximaDirecao = { x: -1, y: 0 };
    } else if ((tecla === "arrowright" || tecla === "d") && direcao.x === 0) {
        proximaDirecao = { x: 1, y: 0 };
    }
});

btnReiniciar.addEventListener("click", iniciarJogo);

iniciarJogo();


