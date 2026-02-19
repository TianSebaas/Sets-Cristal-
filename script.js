function renderizarItens() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    database.itens.forEach(item => {

        const li = document.createElement("li");
        li.classList.add("item");

        // TOPO (imagem + nome)
        const topo = document.createElement("div");
        topo.classList.add("topo");

        const img = document.createElement("img");
        img.src = item.imagem;
        img.alt = item.nome;

        const nome = document.createElement("strong");
        nome.textContent = item.nome;

        topo.appendChild(img);
        topo.appendChild(nome);

        // STATUS
        const status = document.createElement("div");
        status.classList.add("status");

        // CONTROLE CRISTAL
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

            function criarStatus(texto, valorFinal) {
                const span = document.createElement("span");
                span.classList.add("status-item");
                span.innerHTML = `${texto}: <strong>${valorFinal}</strong>`;
                status.appendChild(span);

                span.classList.add("animar");
                setTimeout(() => {
                    span.classList.remove("animar");
                }, 300);
            }

            if (item.vit !== undefined) {
                const reducao = (item.reducao?.vit || 0) * cristais;
                const valor = Math.max(0, item.vit - reducao);
                criarStatus("❤️ Vit", valor);
            }

            if (item.def !== undefined) {
                const reducao = (item.reducao?.def || 0) * cristais;
                const valor = Math.max(0, item.def - reducao);
                criarStatus("🛡 Def", valor);
            }

            if (item.atk !== undefined) {
                const reducao = (item.reducao?.atk || 0) * cristais;
                const valor = Math.max(0, item.atk - reducao);
                criarStatus("⚔ Ataque", valor);
            }

            if (item.pen !== undefined) {
                const reducao = (item.reducao?.pen || 0) * cristais;
                const valor = Math.max(0, item.pen - reducao);
                criarStatus("🗡 Penetração", valor);
            }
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

renderizarItens();
