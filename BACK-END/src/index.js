import express from 'express';
import conexao from './config/database.js';
import rotas from './rotas.js';
import cors from 'cors'; //importar o cors para index

const app = express();
app.use(cors()); //habilitar cors no backend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//permite que o backend receba dados do formulário html
app.use(rotas);

conexao.query('select 1')
.then(()=> { //arrow function ()=> substitui function() 
    console.log('Banco conectado com sucesso');

    app.listen(3001, () => {
        console.log('Servidor rodando em:');
        console.log('http://localhost:3001');
    });
})
.catch((erro) => {
    console.log(erro);
    console.log('Falha na conexão com banco');
});

export default app;