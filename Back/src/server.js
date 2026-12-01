require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI não definida. Crie o arquivo .env (veja .env.example).");
  process.exit(1);
}

// ---------- Banco ----------
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch((erro) => {
    console.error("Erro ao conectar no MongoDB:", erro.message);
    process.exit(1);
  });

const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Nome é obrigatório"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "E-mail é obrigatório"],
    trim: true,
    lowercase: true,
    unique: true,
  },
  saldo: {
    type: Number,
    default: 0,
  },
  // select: false -> a senha (hash) nunca volta nas consultas
  password: {
    type: String,
    required: [true, "Senha é obrigatória"],
    select: false,
  },
});

const Client = mongoose.model("Client", clientSchema);

// ---------- Middlewares ----------
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
  })
);

// ---------- Funções auxiliares ----------
function senhaValida(senha) {
  return typeof senha === "string" && senha.length >= 6;
}

function tratarErro(res, erro) {
  if (erro.code === 11000) {
    return res.status(409).json({ mensagem: "E-mail já cadastrado" });
  }
  if (erro.name === "ValidationError") {
    const mensagem = Object.values(erro.errors)
      .map((e) => e.message)
      .join("; ");
    return res.status(400).json({ mensagem });
  }
  console.error(erro);
  return res.status(500).json({ mensagem: "Erro interno no servidor" });
}

// ---------- Rotas ----------
app.get("/", (req, res) => {
  res.status(200).send("<h1>API funcionando</h1>");
});

// Listar todos
app.get("/usuario", async (req, res) => {
  try {
    const usuarios = await Client.find();
    res.status(200).json(usuarios);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// Buscar por id
app.get("/usuario/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ mensagem: "Id inválido" });
  }
  try {
    const usuario = await Client.findById(id);
    if (!usuario) {
      return res.status(404).json({ mensagem: "Usuário não encontrado" });
    }
    res.status(200).json(usuario);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// Criar
app.post("/usuario", async (req, res) => {
  const { name, email, password } = req.body;
  if (!senhaValida(password)) {
    return res
      .status(400)
      .json({ mensagem: "A senha deve ter pelo menos 6 caracteres" });
  }
  try {
    const senhaHash = await bcrypt.hash(password, 10);
    const usuario = await Client.create({ name, email, password: senhaHash });
    res.status(201).json({ mensagem: "Usuário criado", id: usuario._id });
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// Atualizar
app.put("/usuario/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ mensagem: "Id inválido" });
  }
  try {
    const dados = {};
    for (const campo of ["name", "email", "saldo"]) {
      if (req.body[campo] !== undefined) dados[campo] = req.body[campo];
    }
    if (req.body.password !== undefined) {
      if (!senhaValida(req.body.password)) {
        return res
          .status(400)
          .json({ mensagem: "A senha deve ter pelo menos 6 caracteres" });
      }
      dados.password = await bcrypt.hash(req.body.password, 10);
    }

    const usuario = await Client.findByIdAndUpdate(id, dados, {
      new: true,
      runValidators: true,
    });
    if (!usuario) {
      return res.status(404).json({ mensagem: "Usuário não encontrado" });
    }
    res.status(200).json(usuario);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// Remover
app.delete("/usuario/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ mensagem: "Id inválido" });
  }
  try {
    const usuario = await Client.findByIdAndDelete(id);
    if (!usuario) {
      return res.status(404).json({ mensagem: "Usuário não encontrado" });
    }
    res.status(200).json({ mensagem: "Usuário deletado" });
  } catch (erro) {
    tratarErro(res, erro);
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
