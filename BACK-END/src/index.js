import express from 'express';
import conexao from './config/database.js';
import rotas from './rotas.js';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(express.static('public')); // <--- Serve o index.html direto em http://localhost:3001/index.html
app.use(rotas);


conexao.query('select 1')
.then(() => {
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
