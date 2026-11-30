// IMPORTAR O ROUTER DO EXPRESS
import { Router } from "express";
// IMPORTA A CONEXÃO DO BANCO DE DADOS
import conexao from './config/database.js';

const router = Router();

router.get("/", async (req, res) => {
    res.json({ mensagem: "API ESTÁ ONLINE" });
});

// FUNÇÃO DE CADASTRO (Usada tanto em /cliente quanto em /)
const cadastrarCliente = async (req, res) => {
    try {
        // Aceita variações em maiúsculo/minúsculo vindas do HTML
        const nome = req.body.nome || req.body.NOME || req.body.NOME_COMPLETO || req.body.nome_completo;
        const endereco = req.body.endereco || req.body.ENDERECO;
        const cidade = req.body.cidade || req.body.CIDADE;
        const estado = req.body.estado || req.body.ESTADO;
        const cep = req.body.cep || req.body.CEP;
        const email = req.body.email || req.body.EMAIL;
        const senha = req.body.senha || req.body.SENHA;
        const cpf = req.body.cpf || req.body.CPF;

        // Se o HTML não enviar 'usuario', cria um automático (até 15 caracteres) para não dar erro no banco
        const usuario = req.body.usuario || req.body.USUARIO || (email ? email.split("@")[0].slice(0, 15) : cpf.slice(0, 15));

        const [rows] = await conexao.query(
            "INSERT INTO `CLIENTE` (`nome`, `endereco`, `cidade`, `estado`, `cep`, `email`, `usuario`, `senha`, `cpf`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [nome, endereco, cidade, estado, cep, email, usuario, senha, cpf]
        );

        if (rows.affectedRows > 0) {
            res.send(`
                <h1>Cadastro realizado com sucesso!</h1>
                <p>O cliente ${nome} foi cadastrado.</p>
                <a href="http://127.0.0.1:5501/BACK-END/index.html">
                    Voltar ao formulário
                </a>
            `);
        } else {
            res.status(400).json({ msg: "Falha ao cadastrar o cliente" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).send(`
            <h1>Erro ao cadastrar</h1>
            <p>${error.message}</p>
            <a href="http://127.0.0.1:5501/BACK-END/index.html">
                Voltar ao formulário
            </a>
        `);
    }
};

// ROTA PARA CADASTRAR UM CLIENTE NO BANCO (Aceita /cliente e /)
router.post("/cliente", cadastrarCliente);
router.post("/", cadastrarCliente);

// ROTA PARA LISTAR TODOS OS CLIENTES DO BANCO
router.get("/cliente", async (req, res) => {
    try {
        const [consulta] = await conexao.query(
            "SELECT `id`, `nome`, `endereco`, `cidade`, `estado`, `cep`, `email`, `usuario`, `senha`, `cpf`, `data_cadastro`, `data_atualizacao` FROM `CLIENTE`"
        );
        res.json(consulta);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

// LISTAR CLIENTE POR ID
router.get("/cliente/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [consulta] = await conexao.query(
            "SELECT `id`, `nome`, `endereco`, `cidade`, `estado`, `cep`, `email`, `usuario`, `senha`, `cpf`, `data_cadastro`, `data_atualizacao` FROM `CLIENTE` WHERE `id` = ?",
            [id]
        );

        if (consulta.length > 0) {
            res.json(consulta[0]);
        } else {
            res.status(404).json({ msg: "Cliente não existe" });
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

// ROTA PARA ATUALIZAR UM CLIENTE NO BANCO DE DADOS
router.put("/cliente/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const nome = req.body.nome || req.body.NOME || req.body.NOME_COMPLETO || req.body.nome_completo;
        const endereco = req.body.endereco || req.body.ENDERECO;
        const cidade = req.body.cidade || req.body.CIDADE;
        const estado = req.body.estado || req.body.ESTADO;
        const cep = req.body.cep || req.body.CEP;
        const email = req.body.email || req.body.EMAIL;
        const senha = req.body.senha || req.body.SENHA;
        const cpf = req.body.cpf || req.body.CPF;

        const [atualizar] = await conexao.query(
            "UPDATE `CLIENTE` SET `nome` = ?, `endereco` = ?, `cidade` = ?, `estado` = ?, `cep` = ?, `email` = ?, `senha` = ?, `cpf` = ? WHERE `id` = ?",
            [nome, endereco, cidade, estado, cep, email, senha, cpf, id]
        );

        if (atualizar.affectedRows > 0) {
            res.json({ msg: "Cliente atualizado com sucesso" });
        } else {
            res.status(404).json({ msg: "Falha ao atualizar o cliente" });
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

// ROTA PARA DELETAR UM CLIENTE
router.delete("/cliente/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await conexao.query("DELETE FROM `CLIENTE` WHERE `id` = ?", [id]);

        if (resultado.affectedRows > 0) {
            res.json({ msg: "Cliente deletado com sucesso" });
        } else {
            res.status(404).json({ msg: "Falha ao deletar o cliente" });
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

export default router;
