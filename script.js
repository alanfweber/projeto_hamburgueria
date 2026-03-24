const produtos = [
  { nome: "Hamburguer Clássico", preco: 20 },
  { nome: "X-Bacon", preco: 25 },
  { nome: "X-Tudo", preco: 30 },
  { nome: "Batata Frita", preco: 12 },
  { nome: "Refrigerante", preco: 8 },
  { nome: "Milkshake", preco: 15 }
];

let carrinho = [];

function carregarMenu() {
  const menu = document.getElementById("menu");
  menu.innerHTML = "";

  produtos.forEach((p, index) => {
    const div = document.createElement("div");
    div.classList.add("item");

    div.innerHTML = `
      <span>${p.nome} - R$ ${p.preco}</span>
      <button onclick="adicionar(${index})">+</button>
    `;

    menu.appendChild(div);
  });
}

function adicionar(index) {
  const produto = produtos[index];

  const item = carrinho.find(p => p.nome === produto.nome);

  if (item) {
    item.qtd++;
  } else {
    carrinho.push({ ...produto, qtd: 1 });
  }

  atualizarCarrinho();
}

function remover(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const cart = document.getElementById("cart");
  const totalEl = document.getElementById("total");

  cart.innerHTML = "";
  let total = 0;

  carrinho.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.nome} x${item.qtd} - R$ ${item.preco * item.qtd}
      <button onclick="remover(${index})">❌</button>
    `;

    cart.appendChild(li);
    total += item.preco * item.qtd;
  });

  totalEl.textContent = "Total: R$ " + total;
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Carrinho vazio!");
    return;
  }

  alert("Pedido realizado com sucesso 🚀");
  carrinho = [];
  atualizarCarrinho();
}

carregarMenu();