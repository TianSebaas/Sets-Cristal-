const iconesStatus = {
    vit: "❤️",
    def: "🛡",
    atk: "⚔",
    pen: "🗡"
};

// ===== ABAS =====

function trocarAba(nome) {
    document.querySelectorAll(".aba").forEach(a => a.classList.remove("ativa"));
    document.querySelectorAll(".tab-button").forEach(b => b.classList.remove("active"));

    document.getElementById(nome).classList.add("ativa");

    if (nome === "inventario") {
        document.querySelectorAll(".tab-button")[0].classList.add("active");
    } else {
        document.querySelectorAll(".tab-button")[1].classList.add("active");
    }
}

// ===== INVENTÁRIO =====

function renderizarItens() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    database.itens.forEach(item => {

        const li = document.createElement("li");
        li.classList.add("item");

        const topo = document.createElement("div");
        topo.classList.add("topo");

        const img = document.createElement("img");
        img.src = item.imagem;

        const nome = document.createElement("strong");
        nome.textContent = item.nome;

        topo.appendChild(img);
        topo.appendChild(nome);

        const status = document.createElement("div");

        const controle = document.createElement("div");
        controle.classList.add("controle");

        const cristalImg = document.createElement("img");
        cristalImg.src = "img/cristal.gif";
        cristalImg.classList.add("cristal-icon");

        const label = document.createElement("label");
        label.textContent = "Cristais:";

        const inputCristais = document.createElement("input");
        inputCristais.type = "number";
        inputCristais.min = 0;
        inputCristais.value = 0;

        function atualizarStatus() {
            const cristais = parseInt(inputCristais.value) || 0;
            status.innerHTML = "";

            function criarStatus(tipo, valorFinal) {
                const span = document.createElement("span");
                span.classList.add("status-item");
                span.innerHTML = `${iconesStatus[tipo]} ${tipo.toUpperCase()}: <strong>${valorFinal}</strong>`;
                status.appendChild(span);
            }

            if (item.vit !== undefined)
                criarStatus("vit", Math.max(0, item.vit - item.reducao.vit * cristais));

            if (item.def !== undefined)
                criarStatus("def", Math.max(0, item.def - item.reducao.def * cristais));

            if (item.atk !== undefined)
                criarStatus("atk", Math.max(0, item.atk - item.reducao.atk * cristais));

            if (item.pen !== undefined)
                criarStatus("pen", Math.max(0, item.pen - item.reducao.pen * cristais));
        }

        inputCristais.addEventListener("input", atualizarStatus);
        atualizarStatus();

        controle.appendChild(cristalImg);
        controle.appendChild(label);
        controle.appendChild(inputCristais);

        li.appendChild(topo);
        li.appendChild(status);
        li.appendChild(controle);

        lista.appendChild(li);
    });
}

// ===== CALCULADORA VISUAL =====

function iniciarCalculadora() {

    const selecaoItens = document.getElementById("selecaoItens");
    const inputsStatus = document.getElementById("inputsStatus");
    const resultado = document.getElementById("resultado");
    const previewImagem = document.getElementById("previewImagem");
    const previewNome = document.getElementById("previewNome");

    let itemSelecionado = null;

    database.itens.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("item-selecao");

        div.innerHTML = `
            <img src="${item.imagem}">
            <span>${item.nome}</span>
        `;

        div.addEventListener("click", () => {
            document.querySelectorAll(".item-selecao").forEach(i => i.classList.remove("ativo"));
            div.classList.add("ativo");

            itemSelecionado = item;
            atualizarCalculadora();
        });

        selecaoItens.appendChild(div);
    });

    function atualizarCalculadora() {
        if (!itemSelecionado) return;

        inputsStatus.innerHTML = "";
        resultado.innerHTML = "";

        previewImagem.src = itemSelecionado.imagem;
        previewNome.textContent = itemSelecionado.nome;

        function criarInput(tipo, valorBase) {
            const div = document.createElement("div");
            div.classList.add("linha-status");

            div.innerHTML = `
                <label>${iconesStatus[tipo]} ${tipo.toUpperCase()} (Base: ${valorBase})</label>
                <input type="number" id="input_${tipo}" min="0" max="${valorBase}" value="0">
            `;

            inputsStatus.appendChild(div);
            div.querySelector("input").addEventListener("input", calcularCristais);
        }

        if (itemSelecionado.vit !== undefined) criarInput("vit", itemSelecionado.vit);
        if (itemSelecionado.def !== undefined) criarInput("def", itemSelecionado.def);
        if (itemSelecionado.atk !== undefined) criarInput("atk", itemSelecionado.atk);
        if (itemSelecionado.pen !== undefined) criarInput("pen", itemSelecionado.pen);
    }

    function calcularCristais() {
        let maxCristais = 0;

        ["vit", "def", "atk", "pen"].forEach(tipo => {
            if (itemSelecionado[tipo] !== undefined) {
                const input = document.getElementById(`input_${tipo}`);
                const valorDesejado = parseInt(input.value) || 0;
                const reducao = itemSelecionado.reducao[tipo];

                const cristais = Math.ceil((itemSelecionado[tipo] - valorDesejado) / reducao);
                if (cristais > maxCristais) maxCristais = cristais;
            }
        });

        maxCristais = Math.max(0, maxCristais);

        resultado.innerHTML = `
            <img src="img/cristal.gif" class="cristal-resultado">
            Cristais necessários: <strong>${maxCristais}</strong>
        `;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarItens();
    iniciarCalculadora();
});
