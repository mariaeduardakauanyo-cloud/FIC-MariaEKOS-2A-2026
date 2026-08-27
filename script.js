let jogadores = [];

function adicionarJogador() {
    const nome = document.getElementById("nome").value.trim();
    const nickname = document.getElementById("nickname").value.trim();
    const personagem = document.getElementById("personagem").value;
    const vida = document.getElementById("vida").value;

    if (nome === "") {
        alert("Digite o nome do jogador.");
        return;
    }

    if (nickname === "") {
        alert("Digite o nickname.");
        return;
    }

    if (personagem === "") {
        alert("Selecione um personagem.");
        return;
    }

    const jogador = {
        nome: nome,
        nickname: nickname,
        personagem: personagem,
        vida: vida
    };

    jogadores.push(jogador);

    atualizarTela();
    limparFormulario();
}

function atualizarTela() {
    const lista = document.getElementById("listaJogadores");
    const total = document.getElementById("totalJogadores");

    total.textContent = "Total: " + jogadores.length;

    lista.innerHTML = "";

    jogadores.forEach(function(jogador) {
        const div = document.createElement("div");

        div.className = "jogador";

        div.innerHTML = `
            <div class="informacoes">
                <h3>${jogador.nome}</h3>

                <p>
                    Nickname: ${jogador.nickname}
                    · ${jogador.personagem}
                </p>
            </div>

            <div class="vida">
                Vida: ${jogador.vida}
            </div>
        `;

        lista.appendChild(div);
    });
}

function limparFormulario() {
    document.getElementById("nome").value = "";
    document.getElementById("nickname").value = "";
    document.getElementById("personagem").value = "";
    document.getElementById("vida").value = 100;
}

function cancelar() {
    limparFormulario();
}