const API_URL = "http://localhost:3000/usuario";

const formulario = document.getElementById("formularioCadastro");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto, tipo) {
  mensagem.className = `alert alert-${tipo}`;
  mensagem.textContent = texto;
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const dados = {
    name: document.getElementById("Nome").value,
    email: document.getElementById("Email").value,
    password: document.getElementById("Senha").value,
  };

  try {
    const resposta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    const corpo = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
      throw new Error(corpo.mensagem || `Erro no servidor (${resposta.status})`);
    }

    mostrarMensagem("Cadastro realizado! Redirecionando...", "success");
    formulario.reset();
    setTimeout(() => {
      window.location.href = `../user/index.html?id=${encodeURIComponent(corpo.id)}`;
    }, 1000);
  } catch (erro) {
    mostrarMensagem(erro.message, "danger");
  }
});
