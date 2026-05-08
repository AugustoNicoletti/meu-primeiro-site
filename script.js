const botao = document.getElementById("botao");

const nome = document.getElementById("nome");

const texto = document.getElementById("texto");

botao.addEventListener("click", function() {

  if (nome.value === "") {

    texto.innerHTML = "⚠️ Digite seu nome";

    texto.style.color = "orange";

  } else {

    texto.innerHTML =
      "🚀 Bem-vindo, " + nome.value;

    texto.style.color = "#22c55e";

  }

});