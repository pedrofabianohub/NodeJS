require("dotenv").config();

const express = require("express");
const server = express();

const cors = require("cors");
server.use(cors());

server.use(express.json());

const port = process.env.PORT || 8080;
server.listen(port, () => console.log(`Executando na porta ${port}`));

const pool = require("./db");

pool
  .promise()
  .query("SELECT 1")
  .then(() => console.log("MySQL conectado!"))
  .catch((error) =>
    console.error("Erro no MySQL:", error.message),
  );

module.exports = server;
