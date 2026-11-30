//IMPORTAR O ROUTER DO EXPRESS
import { Router } from "express";
//IMPORTA A CONEXÃO DO BANCO DE DADOS
import conexao from './config/database.js';

const router = Router();

router.get("/", async(req,res)=>{
    res.json({mensagem: "API ESTÁ ONLINE"});
});

//Rota para cadastrar um usuario no banco
router.post("/usuarios", async(req,res) => {
    //objeto chega pela requisição
    const { NOME, ENDERECO, CIDADE, ESTADO, CEP, EMAIL, SENHA, CPF } = req.body;


    const [rows] = await conexao.query("INSERT INTO usuarios(nome,idade,cidade,estado) VALUES(?,?,?,?)",
        [nome,idade,cidade,estado])

        if(rows.affectedRows > 0){
            res.json("Usuário cadastrado com sucesso");
        }
        else{
            res.json("Falha ao cadastrar o usuário");
        }
});

//ROTAS PARA LISTAR OS OBJETOS DO BANCO 
router.get("/usuarios", async(req,res)=>{
    const [consulta] = await conexao.query("SELECT id, nome, idade, cidade, estado FROM usuarios");

    res.json(consulta);
});

//LISTAR OBJETOS POR ID
router.get("/usuarios/:id", async(req,res)=>{
    const {id} = req.params; //ID chega pelo parametro da req.


    const [consulta] = await conexao.query("SELECT id, nome, idade, cidade, estado FROM usuarios WHERE id = ?", [id]);

    if(consulta.length > 0){
        res.json(consulta);
    }
    else{
        res.json({msg:"Objeto não existe"});
    }
});

//ROTA PARA ATUALIZAR UM OBJETO NO BANCO DE DADOS
router.put("/usuarios/:id", async(req,res)=>{
    const{nome,idade,cidade} = req.body;
    const {id} = req.params; 

    const [atualizar] = await conexao.query("UPDATE usuarios SET nome = ?, idade = ?, cidade = ? WHERE id = ?", [nome,idade,cidade,id]);


    if(atualizar.affectedRows > 0)
    {
        res.json({msg: "Objeto cadastrado com sucesso"});
    }
    else
    {
    res.json({msg: "Falha ao atualizar o objeto"});
    }
});

router.delete("/usuarios/:id", async(req,res)=> {
    const {id} = req.params;

    const [resultado] = await conexao.query("DELETE FROM usuarios WHERE id = ?",[id]);

    if(resultado.length > 0){
        res.json({msg:"Usuario deletado com sucesso"});
    } 
    else{
        res.json({msg:"Falha ao deletar o usuario"});
    }
});

export default router;
