import axios from "axios";

export default async function getCotacao(){

    console.log("Antes")

    var url = 'https://economia.awesomeapi.com.br/json/last/USD-BRL?token=<sua_chave_de_api_aqui>';
    var results = []

    await axios.get(url)
        .then(function (response) {

            const data = response.data;

            const ask = data.USDBRL.ask;
            const name = data.USDBRL.name;

            console.log("Cotacao")
            console.log(ask)
            console.log(name)

            results = [ask, name]

        })
        .catch(function (error) {
            console.log('Erro ao obter cotação');
            console.log(error);
        })

    return results;
}