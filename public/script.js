const data = {
  "produtos": [
    {
      "id": 1,
      "nome": "Hades",
      "preco": 125.70,
      "categoria": "Indie",
      "imagem": "https://cdn1.epicgames.com/min/offer/1200x1600-1200x1600-e92fa6b99bb20c9edee19c361b8853b9.jpg",
      "descricao": "Desafie o deus dos mortos enquanto você batalha para sair do Submundo.",
      "emEstoque": true
    },
    {
      "id": 2,
      "nome": "Forza Horizon 6",
      "preco": 299.90,
      "categoria": "Corrida",
      "imagem": "https://upload.wikimedia.org/wikipedia/pt/0/03/Forza_Horizon_6.jpg",
      "descricao": "A mais nova entrada da série Forza Horizon com mapa aberto gigante.",
      "emEstoque": true
    },
    {
      "id": 3,
      "nome": "Firewatch",
      "preco": 37.99,
      "categoria": "Aventura",
      "imagem": "https://store-images.s-microsoft.com/image/apps.15571.68688977722932617.c18986e0-354d-49e5-a689-33d52a7432cb.f9f494d3-344f-411f-9b26-7f175a994678",
      "descricao": "Jogo de aventura ambientado nas florestas selvagens de Wyoming.",
      "emEstoque": true
    },
    {
      "id": 4,
      "nome": "Transformers: Devastation",
      "preco": 89.90,
      "categoria": "Ação",
      "imagem": "https://upload.wikimedia.org/wikipedia/pt/9/9d/Transformers_Devastation_Xbox_One_NTSC.png",
      "descricao": "Jogo de ação da PlatinumGames com os Autobots clássicos.",
      "emEstoque": true
    },
    {
      "id": 5,
      "nome": "Transformers: Fall of Cybertron",
      "preco": 74.90,
      "categoria": "Ação",
      "imagem": "https://m.media-amazon.com/images/I/71wxXyR903L._AC_UF1000,1000_QL80_.jpg",
      "descricao": "A guerra épica em Cybertron chega ao fim.",
      "emEstoque": true
    },
    {
      "id": 6,
      "nome": "Pokémon Sun",
      "preco": 199.90,
      "categoria": "RPG",
      "imagem": "https://www.gamevicio.com/wp-content/uploads/2020/04/pokemon-sun-cover-004551-2.webp",
      "descricao": "Pacote duplo com Pokémon Sun e Moon para Nintendo 3DS.",
      "emEstoque": false
    },
    {
      "id": 7,
      "nome": "Portal 2",
      "preco": 27.99,
      "categoria": "Puzzle",
      "imagem": "https://upload.wikimedia.org/wikipedia/en/f/f9/Portal2cover.jpg",
      "descricao": "Puzzles geniais e modo cooperativo num clássico absoluto.",
      "emEstoque": true
    },
    {
      "id": 8,
      "nome": "Forza Horizon 5",
      "preco": 249.90,
      "categoria": "Corrida",
      "imagem": "https://upload.wikimedia.org/wikipedia/pt/d/dc/Capa_de_Forza_Horizon_5.jpg",
      "descricao": "Explore o México em um vasto mapa aberto com mais de 500 carros.",
      "emEstoque": true
    }
  ]
}


var productList = document.getElementById("product-list");
var productDetails = document.getElementById("product-details");
var searchInput = document.querySelector("#search");
var categorySelect = document.querySelector("#category");
var btnRender = document.getElementById("btnRender");


function formatPrice(preco) {
  return "R$ " + preco.toFixed(2);
}


function createProductCard(produto) {
  var col = document.createElement("div");
  col.setAttribute("class", "col");

  var card = document.createElement("div");
  card.setAttribute("class", "card h-100");
  card.setAttribute("data-id", produto.id);
  card.style.padding = "8px";

  var img = document.createElement("img");
  img.setAttribute("src", produto.imagem);
  img.setAttribute("alt", produto.nome);
  img.setAttribute("class", "card-img-top");

  var body = document.createElement("div");
  body.setAttribute("class", "card-body");

  var nome = document.createElement("h5");
  nome.setAttribute("class", "card-title");
  nome.innerHTML = produto.nome;

  var preco = document.createElement("p");
  preco.innerHTML = formatPrice(produto.preco);

  var categoria = document.createElement("p");
  categoria.innerHTML = "Categoria: " + produto.categoria;

  var btnDetalhes = document.createElement("button");
  btnDetalhes.setAttribute("class", "btn btn-primary btn-sm me-2");
  btnDetalhes.innerHTML = "Ver detalhes";

  var btnDestaque = document.createElement("button");
  btnDestaque.setAttribute("class", "btn btn-warning btn-sm");
  btnDestaque.innerHTML = "Destacar";


  btnDetalhes.addEventListener("click", function() {
    showProductDetails(produto);
  });


  btnDestaque.addEventListener("click", function() {
    card.classList.add("highlight");
  });

  body.appendChild(nome);
  body.appendChild(preco);
  body.appendChild(categoria);
  body.appendChild(btnDetalhes);
  body.appendChild(btnDestaque);

  card.appendChild(img);
  card.appendChild(body);
  col.appendChild(card);

  return col;
}


function renderProducts(produtos) {
  productList.innerHTML = "";
  for (var i = 0; i < produtos.length; i++) {
    var card = createProductCard(produtos[i]);
    productList.appendChild(card);
  }


  var todosCards = document.querySelectorAll(".card");
  for (var i = 0; i < todosCards.length; i++) {
    console.log("card id: " + todosCards[i].getAttribute("data-id"));
  }
}


function renderCategories() {
  for (var i = 0; i < data.produtos.length; i++) {
    var cat = data.produtos[i].categoria;
    var option = document.createElement("option");
    option.setAttribute("value", cat);
    option.innerHTML = cat;
    categorySelect.appendChild(option);
  }
}


function showProductDetails(produto) {
  productDetails.innerHTML = `
    <div class="card" style="background-color: #16202d; border: none; color: #c6d4df;">
      <div class="card-body">
        <h5 class="card-title">${produto.nome}</h5>
        <p class="card-text"><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
        <p class="card-text"><strong>Categoria:</strong> ${produto.categoria}</p>
        <p class="card-text"><strong>Em estoque:</strong> ${produto.emEstoque ? "Sim" : "Não"}</p>
        <p class="card-text">${produto.descricao}</p>
      </div>
    </div>
  `;
}


function filterProducts() {
  var texto = searchInput.value.toLowerCase();
  var categoria = categorySelect.value;
  var resultado = [];

  for (var i = 0; i < data.produtos.length; i++) {
    var produto = data.produtos[i];
    var nomeOk = produto.nome.toLowerCase().includes(texto);
    var catOk = categoria === "Todas" || produto.categoria === categoria;

    if (nomeOk && catOk) {
      resultado.push(produto);
    }
  }

  return resultado;
}


searchInput.addEventListener("input", function() {
  renderProducts(filterProducts());
});

categorySelect.addEventListener("change", function() {
  renderProducts(filterProducts());
});

btnRender.addEventListener("click", function() {
  renderProducts(filterProducts());
});

renderCategories();
renderProducts(data.produtos);