const express= require ("express");

const app = express();

const PORT = 8081;

app.listen(
    PORT, ()=> {
        console.log(`Servidor de pedidos está funcionando na porta ${PORT}`);
    }
);