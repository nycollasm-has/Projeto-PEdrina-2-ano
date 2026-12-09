
const produto1 = {
    nome: "Zipphone 20",
    preco: "R$ 5.249,99",
    imagem: "img.css/iphoneazul.jpg",
    descricao: "Celular moderno e com ótimo desempenho."
};

const produto2 = {
    nome: "Zipphone 18",
    preco: "R$ 4.999,99",
    imagem: "img.css/iphonebege.jpg",
    descricao: "Celular moderno e com excelente qualidade."
};

const produto3 = {
    nome: "Zipphone 15",
    preco: "R$ 3.999,99",
    imagem: "img.css/iphonebranc.jpg",
    descricao: "Celular com ótimo desempenho."
};

const produto4 = {
    nome: "Zipphone 17",
    preco: "R$ 3.499,99",
    imagem: "img.css/iphonebranco.jpg",
    descricao: "Celular moderno e de ótima qualidade."
};

const produto5 = {
    nome: "Zipphone 16",
    preco: "R$ 2.999,99",
    imagem: "img.css/iphonepreto.jpg",
    descricao: "Celular com design moderno."
};

const produto6 = {
    nome: "Zipphone 18",
    preco: "R$ 2.499,99",
    imagem: "img.css/iphonevinho.jpg",
    descricao: "Celular com ótimo custo-benefício."
};

const produtos = [ produto1, produto2, produto3, produto4, produto5, produto6];

class Produto {
    constructor(nome, preco, imagem, descricao) {
        this.nome = nome;
        this.preco = preco;
        this.imagem = imagem;
        this.descricao = descricao;
    }

    mostrar() {
        return `
            <div class="foto">
                <img src="${this.imagem}" alt="${this.nome}">
            </div>

            <h3>${this.nome}</h3>
            <p class="preco">${this.preco}</p>
        `;
    }
    }

const lista = [];

produtos.forEach(function(item) {
    lista.push(new Produto(
        item.nome,
        item.preco,
        item.imagem,
        item.descricao
    ));
});

const area = document.getElementById("listaProdutos") ||
             document.getElementById("produtos");

if (area) {
    lista.forEach(function(item, indice) {
        const div = document.createElement("div");

        div.className = "cartao";
        div.innerHTML = item.mostrar();

        div.addEventListener("click", function() {
            window.location.href = "detalhes.html?produto=" + indice;
        });

        area.appendChild(div);
    });
}
const nome = document.getElementById("nomeProduto");

if (nome) {
    const numero = window.location.search.split("=")[1];
    const produto = lista[Number(numero)];

    if (produto) {
        nome.innerHTML = produto.nome;

        document.getElementById("precoProduto").innerHTML = produto.preco;
        document.getElementById("imagemProduto").src = produto.imagem;
        document.getElementById("descricaoProduto").innerHTML = produto.descricao;
    }
}
