let itens = [];

function adicionar(nome, cor, armazenamento) {
    itens.push(nome + " - " + cor + " - " + armazenamento);
    mostrar();
}

function remover(posicao) {
    itens.splice(posicao, 1);
    mostrar();
}

function mostrar() {
    let lista = document.getElementById("listaCarrinho");
    let total = document.getElementById("totalCarrinho");
    lista.innerHTML = "";

    for (let i = 0; i < itens.length; i++) {
        let item = document.createElement("li");
        item.textContent = itens[i] + " ";

        let botao = document.createElement("button");
        botao.textContent = "Remover";
        botao.onclick = function() { remover(i); };

        item.appendChild(botao);
        lista.appendChild(item);
    }

    if (itens.length == 0) {
        total.textContent = "Carrinho vazio";
    } else {
        total.textContent = "Itens no carrinho: " + itens.length;
    }
}

function pegarSelecionado(nomeCampo) {
    let opcoes = document.getElementsByName(nomeCampo);
    for (let i = 0; i < opcoes.length; i++) {
        if (opcoes[i].checked) return opcoes[i].value;
    }
}

window.onload = function() {
    document.getElementById("btnCarrinho").onclick = function() {
        let nome = document.getElementById("nomeProduto").textContent;
        adicionar(nome, pegarSelecionado("cor"), pegarSelecionado("armazenamento"));
    };
};