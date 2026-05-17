const WebSocket =
  require("ws");

const axios =
  require("axios");

const wss =
  new WebSocket.Server({
    port: 8080,
  });

console.log(
  "Servidor WebSocket rodando na porta 8080"
);

wss.on(
  "connection",
  (ws) => {

    console.log(
      "Cliente conectado"
    );

    async function enviarClima() {

      try {

        const response =
          await axios.get(
            "https://api.open-meteo.com/v1/forecast?latitude=-30.03&longitude=-51.23&current_weather=true"
          );

        ws.send(
          JSON.stringify(
            response.data
          )
        );

      } catch {

        console.log(
          "Erro ao buscar clima"
        );
      }
    }

    enviarClima();

    const intervalo =
      setInterval(
        enviarClima,
        5000
      );

    ws.on(
      "close",
      () => {

        clearInterval(
          intervalo
        );

        console.log(
          "Cliente desconectado"
        );
      }
    );
  }
);