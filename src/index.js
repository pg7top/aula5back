import express from 'express';
import cors from 'cors';
import './conexao.js';
import './bancodados.js';

const servidor = express();

servidor.use(cors());
servidor.use(express.json());

//Rota de teste
servidor.get('/', function(req, res){
    res.json({menssage: 'servidor rodando'})
});

servidor.listen(4000, function(){
    console.log('Servidor rodando porta 4000')
    console.log('acesse: http://localhost:4000');
});