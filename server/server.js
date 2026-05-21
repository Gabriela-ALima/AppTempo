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

    let intervalo;

    ws.on(
      "message",
      async (mensagem) => {

        const dados =
          JSON.parse(
            mensagem
          );

        const cidade =
          dados.cidade;

        const estado =
          dados.estado;

        async function enviarClima() {

          try {

            const geoResponse =
              await axios.get(
                `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1`
              );

            const local =
              geoResponse.data.results[0];

            if (!local) {

              ws.send(
                JSON.stringify({
                  erro:
                    "Cidade não encontrada",
                })
              );

              return;
            }

            const latitude =
              local.latitude;

            const longitude =
              local.longitude;

            const climaResponse =
              await axios.get(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`
              );

            ws.send(
              JSON.stringify({
                ...climaResponse.data,
                cidade:
                  local.name,
                estado,
              })
            );

          } catch {

            ws.send(
              JSON.stringify({
                erro:
                  "Erro ao buscar clima",
              })
            );
          }
        }

        enviarClima();

        intervalo =
          setInterval(
            enviarClima,
            5000
          );

      }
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