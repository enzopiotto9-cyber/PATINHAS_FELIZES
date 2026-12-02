// IMPORTAR O ROUTER DO EXPRESS
import { Router } from "express";
// IMPORTA A CONEXÃO DO BANCO DE DADOS
import conexao from './config/database.js';

const router = Router();

router.get("/", async (req, res) => {
    res.json({ mensagem: "API ESTÁ ONLINE" });
});

// ROTA PARA CADASTRAR UM CONTATO NO BANCO
router.post("/contato", async (req, res) => {
    try {
        // Campos preenchidos pelo usuário (aceita minúsculo/maiúsculo do formulário HTML)
        const nome = req.body.nome || req.body.NOME;
        const email = req.body.email || req.body.EMAIL;
        const telefone = req.body.telefone || req.body.TELEFONE;
        const mensagem = req.body.mensagem || req.body.MENSAGEM;

        // Campos preenchidos automaticamente
        const empresa_id = 1;
        const tipo = "Contato";

        // Adicionei empresa_id e tipo no INSERT (remova se as colunas não existirem na tabela)
        const [rows] = await conexao.query(
            "INSERT INTO `contato` (`nome`, `email`, `telefone`, `mensagem`, `empresa_id`, `tipo`) VALUES (?, ?, ?, ?, ?, ?)",
            [nome, email, telefone, mensagem, empresa_id, tipo]
        );

        if (rows.affectedRows > 0) {
            res.send(`
                <h1>Mensagem enviada com sucesso!</h1>
                <p>Obrigado pelo contato, ${nome}.</p>
                <a href="http://127.0.0.1:5501/FRONT-END/contato.html">
                    Voltar ao formulário
                </a>
            `);
        } else {
            res.status(400).json({ msg: "Falha ao registrar o contato" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).send(`
            <h1>Erro ao enviar mensagem</h1>
            <p>${error.message}</p>
            <a href="http://127.0.0.1:5501/FRONT-END/contato.html">
                Voltar ao formulário
            </a>
        `);
    }
});

// ROTA PARA LISTAR TODOS OS CONTATOS DO BANCO
router.get("/contato", async (req, res) => {
    try {
        const [consulta] = await conexao.query(
            "SELECT `id`, `nome`, `email`, `telefone`, `mensagem`, `tipo`, `data_cadastro` FROM `contato`"
        );
        res.json(consulta);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

// LISTAR CONTATO POR ID
router.get("/contato/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [consulta] = await conexao.query(
            "SELECT `id`, `nome`, `email`, `telefone`, `mensagem`, `tipo`, `data_cadastro` FROM `contato` WHERE `id` = ?",
            [id]
        );

        if (consulta.length > 0) {
            res.json(consulta[0]);
        } else {
            res.status(404).json({ msg: "Contato não encontrado" });
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

// ROTA PARA ATUALIZAR UM CONTATO NO BANCO DE DADOS
router.put("/contato/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const nome = req.body.nome || req.body.NOME;
        const email = req.body.email || req.body.EMAIL;
        const telefone = req.body.telefone || req.body.TELEFONE;
        const mensagem = req.body.mensagem || req.body.MENSAGEM;

        const [atualizar] = await conexao.query(
            "UPDATE `contato` SET `nome` = ?, `email` = ?, `telefone` = ?, `mensagem` = ? WHERE `id` = ?",
            [nome, email, telefone, mensagem, id]
        );

        if (atualizar.affectedRows > 0) {
            res.json({ msg: "Contato atualizado com sucesso" });
        } else {
            res.status(404).json({ msg: "Falha ao atualizar o contato" });
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

// ROTA PARA DELETAR UM CONTATO
router.delete("/contato/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await conexao.query("DELETE FROM `contato` WHERE `id` = ?", [id]);

        if (resultado.affectedRows > 0) {
            res.json({ msg: "Contato deletado com sucesso" });
        } else {
            res.status(404).json({ msg: "Falha ao deletar o contato" });
        }
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

export default router;
