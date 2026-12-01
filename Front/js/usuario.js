const API_URL = "http://localhost:3000/usuario";

// Se a URL tiver ?id=..., mostra só esse usuário; senão, lista todos.
const id = new URLSearchParams(window.location.search).get("id");

async function carregarUsuarios() {
  const container = document.getElementById("usuario");
  try {
    const url = id ? `${API_URL}/${encodeURIComponent(id)}` : API_URL;
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);

    const dados = await resposta.json();
    mostrarUsuarios(container, Array.isArray(dados) ? dados : [dados]);
  } catch (erro) {
    console.error(erro);
    container.textContent = "Não foi possível carregar os usuários.";
  }
}

function mostrarUsuarios(container, usuarios) {
  container.replaceChildren();

  if (usuarios.length === 0) {
    container.textContent = "Nenhum usuário cadastrado.";
    return;
  }

  usuarios.forEach((usuario) => {
    const nome = document.createElement("h4");
    nome.className = "card-title";
    nome.textContent = usuario.name; // textContent evita injeção de HTML

    const email = document.createElement("p");
    email.className = "card-text";
    email.textContent = usuario.email;

    container.append(nome, email);
  });
}

document.addEventListener("DOMContentLoaded", carregarUsuarios);
