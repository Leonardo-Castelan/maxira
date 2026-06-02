const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); 

const Veiculo = sequelize.define('Veiculo', {
    Placa: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    Modelo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Ano: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    Cor: {
        type: DataTypes.STRING
    },
    Preco: {
        type: DataTypes.FLOAT
    },
    LinkImagem: {
        type: DataTypes.TEXT
    }
});

module.exports = Veiculo;
