const botao = document.getElementById("botao");

const texto = document.getElementById("texto");

let mudou = false;

botao.addEventListener("click", function() {

  if (mudou === false) {

    texto.innerHTML = "🚀 Site criado com JavaScript";

    texto.style.color = "#22c55e";

    botao.innerHTML = "Voltar";

    mudou = true;

  } else {

    texto.innerHTML = "Desenvolvedor Front-End e Automacoes IA";

    texto.style.color = "#3b82f6";

    botao.innerHTML = "Entrar em contato";

    mudou = false;

  }

});