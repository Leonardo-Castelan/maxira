require("dotenv").config();
const express = require("express");
const {sequelize} = require("./config/database");
const Veiculo = require("./models/Veiculo");

const app = express();

app.use(express.json());

app.get("/", (req, res)=> {
    res.status(200).json("Página Inicial.")
})
app.post("/veiculos", async (req, res) => { 
    try {
        const {Placa, Modelo, Ano, Cor,Preco, LinkImagem} = req.body;

        const veiculo = await Veiculo.create({
            Placa,
            Modelo,
            Ano,
            Cor,
            Preco,
            LinkImagem
        });
        res.status(201).json;({
            mensagem: "Veículo criado com sucesso.",
            veiculo
        })
    } catch (error){
        res.status(500).json({
            mensagem: "Erro ao criar veículo.",
            error: error.message
        })

    } 
});

app.get("/veiculos", async (req, res) => { 
    try {
        const veiculos = await Veiculo.findAll();
        res.status(200).json(veiculos);
    } catch (error){
        res.status(500).json({
            mensagem: "Erro ao buscar veículos.",
            error: error.message
        });
    }
});