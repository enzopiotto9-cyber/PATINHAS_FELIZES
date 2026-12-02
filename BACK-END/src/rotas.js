// // IMPORTAR O EXPRESS E O ROUTER
// import express, { Router } from "express";
// // IMPORTA A CONEXÃO DO BANCO DE DADOS
// import conexao from './config/database.js';

// const router = Router();

// // GARANTE QUE O SERVIDOR LEIA FORMULÁRIOS HTML E JSON NESSAS ROTAS
// router.use(express.json());
// router.use(express.urlencoded({ extended: true }));

// // ROTA DE TESTE DA API
// router.get("/", async (req, res) => {
//     res.json({ mensagem: "API ESTÁ ONLINE" });
// });

// // ROTA PARA CADASTRAR UM CONTATO NO BANCO
// router.post("/contato", async (req, res) => {
//     try {
//         const { nome, email, telefone, mensagem } = req.body;

//         // Campos preenchidos automaticamente
//         const empresa_id = 1;
//         const tipo = "Contato";

//         const [rows] = await conexao.query(
//             "INSERT INTO contato (nome, email, telefone, mensagem, empresa_id, tipo) VALUES (?, ?, ?, ?, ?, ?)",
//             [nome, email, telefone, mensagem, empresa_id, tipo]
//         );

//         if (rows.affectedRows > 0) {
//             res.send(`
//                 <h1>Mensagem enviada com sucesso!</h1>
//                 <p>Obrigado pelo contato, ${nome}.</p>
//                 <a href="http://127.0.0.1:5501/FRONT-END/contato.html">
//                     Voltar ao formulário
//                 </a>
//             `);
//         } else {
//             res.status(400).json({ msg: "Falha ao registrar o contato" });
//         }
//     } catch (error) {
//         console.error(error);
//         res.status(500).send(`
//             <h1>Erro ao enviar mensagem</h1>
//             <p>${error.message}</p>
//             <a href="http://127.0.0.1:5501/FRONT-END/contato.html">
//                 Voltar ao formulário
//             </a>
//         `);
//     }
// });

// // ROTA PARA LISTAR TODOS OS CONTATOS DO BANCO
// router.get("/contato", async (req, res) => {
//     try {
//         const [consulta] = await conexao.query(
//             "SELECT `id`, `nome`, `email`, `telefone`, `mensagem`, `tipo`, `data_cadastro` FROM `contato`"
//         );
//         res.json(consulta);
//     } catch (error) {
//         res.status(500).json({ erro: error.message });
//     }
// });

// // LISTAR CONTATO POR ID
// router.get("/contato/:id", async (req, res) => {
//     try {
//         const { id } = req.params;

//         const [consulta] = await conexao.query(
//             "SELECT `id`, `nome`, `email`, `telefone`, `mensagem`, `tipo`, `data_cadastro` FROM `contato` WHERE `id` = ?",
//             [id]
//         );

//         if (consulta.length > 0) {
//             res.json(consulta[0]);
//         } else {
//             res.status(404).json({ msg: "Contato não encontrado" });
//         }
//     } catch (error) {
//         res.status(500).json({ erro: error.message });
//     }
// });

// // ROTA PARA ATUALIZAR UM CONTATO NO BANCO DE DADOS
// router.put("/contato/:id", async (req, res) => {
//     try {
//         const { id } = req.params;
//         const nome = req.body.nome || req.body.NOME;
//         const email = req.body.email || req.body.EMAIL;
//         const telefone = req.body.telefone || req.body.TELEFONE;
//         const mensagem = req.body.mensagem || req.body.MENSAGEM;

//         const [atualizar] = await conexao.query(
//             "UPDATE `contato` SET `nome` = ?, `email` = ?, `telefone` = ?, `mensagem` = ? WHERE `id` = ?",
//             [nome, email, telefone, mensagem, id]
//         );

//         if (atualizar.affectedRows > 0) {
//             res.json({ msg: "Contato atualizado com sucesso" });
//         } else {
//             res.status(404).json({ msg: "Falha ao atualizar o contato" });
//         }
//     } catch (error) {
//         res.status(500).json({ erro: error.message });
//     }
// });

// // ROTA PARA DELETAR UM CONTATO
// router.delete("/contato/:id", async (req, res) => {
//     try {
//         const { id } = req.params;

//         const [resultado] = await conexao.query("DELETE FROM `contato` WHERE `id` = ?", [id]);

//         if (resultado.affectedRows > 0) {
//             res.json({ msg: "Contato deletado com sucesso" });
//         } else {
//             res.status(404).json({ msg: "Falha ao deletar o contato" });
//         }
//     } catch (error) {
//         res.status(500).json({ erro: error.message });
//     }
// });

// export default router;






//_____________________________________________________________________________________
//IMPORTAR O ROUTER DO EXPRESS 
import { Router } from "express";
//IMPORTAR A CONEXÃO DO BANCO DE DADOS
import conexao from './config/database.js';

const router = Router();

//rota raiz da API
router.get("/", async (req, res) => {
    res.json({ mensagem: "API ESTÁ ONLINE" });
});

//Rota para cadastrar um usuário no banco
router.post("/contato", async (req, res) => {
    //objeto chega pela requisição
    const { nome, email, telefone, mensagem } = req.body;

    const empresa_id = 1;
    const tipo = "Contato";

    const [rows] = await conexao.query("INSERT INTO contato (nome,email,telefone,mensagem,empresa_id,tipo) VALUES(?,?,?,?,?,?)",
        [nome, email, telefone, mensagem, empresa_id, tipo]);

    if (rows.affectedRows > 0) {
        res.send(`
                <h1>Cadastro realizado com sucesso!</h1>

                <p>O usuário ${nome} foi cadastrado.</p>

                <a href="http://127.0.0.1:5501/FRONT-END/contato.html">
                    Voltar ao formulário
                </a>
            `);
    }
    else {
        res.json("Falha ao cadastrar o usuário");
    }
});

router.get("/contato", async (req, res) => {
    
        const [consulta] = await conexao.query(
            "SELECT id, empresa_id, nome, email, telefone, mensagem, tipo, data_cadastro FROM contato"
        );

        console.log(consulta);

        res.json(consulta); 
    
    
        res.json({ msg: "Erro no servidor" })
        // console.log(erro)
    
});

// router.get("/contato", async (req, res) => {
//     const [consulta] = await conexao.query("SELECT id, empresa_id, nome, email, telefone, mensagem, tipo, data_cadastro FROM contato");

//     // res.json(consulta);
//     console.log(consulta);
// });

//LISTAR OBJETOS POR ID
router.get("/contato/:id", async (req, res) => {
    const { id } = req.params; //ID chega pelo parametro da req.


    const [consulta] = await conexao.query("SELECT id, empresa_id, nome, email, telefone, mensagem, tipo, data_cadastro FROM contato WHERE id = ?", [id]);

    if (consulta.length > 0) {
        res.json(consulta);
    }
    else {
        res.json({ msg: "Objeto não existe" });
    }
});

//atualizar o contato
router.put("/contato/:id", async(req,res)=>{
    const{nome,email,telefone,mensagem} = req.body;
    const {id} = req.params; 

    const [atualizar] = await conexao.query("UPDATE contato SET nome = ?, email = ?, telefone = ?, mensagem = ?  WHERE id = ?", [nome,email,telefone,mensagem,id]);


    if(atualizar.affectedRows > 0)
    {
        res.json({msg: "Objeto cadastrado com sucesso"});
    }
    else
    {
    res.json({msg: "Falha ao atualizar o objeto"});
    }
});
//deletar o contato
router.delete("/contato/:id", async(req,res)=> {
    const {id} = req.params;

    const [resultado] = await conexao.query("DELETE FROM contato WHERE id = ?",[id]);

    if(resultado.length > 0){
        res.json({msg:"Falha ao deletar o contato"});
    } 
    else{
        res.json({msg:"Contato deletado com sucesso"});
    }
});

export default router;

