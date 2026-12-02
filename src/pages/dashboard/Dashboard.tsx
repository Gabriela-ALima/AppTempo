import {
  useLocation,
} from "react-router-dom";

import useWebSocket
from "../../hooks/useWebSocket";

import Header
from "../../components/header/Header";

import Footer
from "../../components/footer/Footer";

import {
  FaTemperatureHigh,
  FaTint,
} from "react-icons/fa";

import {
  WiStrongWind,
  WiDayCloudy,
  WiRain,
} from "react-icons/wi";

import {
  obterClima,
} from "../../utils/clima";

import "./Dashboard.css";

function Dashboard() {

  const location =
    useLocation();

  const cidade =
    location.state?.cidade ||
    "Porto Alegre";

  const estado =
    location.state?.estado ||
    "RS";

  const clima =
    useWebSocket(
      cidade,
      estado
    );

  if (
    !clima ||
    !clima.current_weather ||
    !clima.daily
  ) {

    return (

      <div className="carregando">

        <WiDayCloudy
          className="icone-loading"
        />

        <p>
          Carregando clima...
        </p>

      </div>
    );
  }

  const dadosClima =
    obterClima(
      clima.current_weather.weathercode
    );

  const hoje =
    new Date();

  hoje.setHours(
    0,
    0,
    0,
    0
  );

  const indiceHoje =
    clima.daily.time.findIndex(
      (dia) => {
        
        const dataDia =
          new Date(
            `${dia}T00:00:00`
          );

        dataDia.setHours(
          0,
          0,
          0,
          0
        );

        return (
          dataDia.getTime() ===
          hoje.getTime()
        );
      }
    );

  const diasFiltrados =
    clima.daily.time.slice(
      indiceHoje
    );

  const maximasFiltradas =
    clima.daily.temperature_2m_max.slice(
      indiceHoje
    );

  const minimasFiltradas =
    clima.daily.temperature_2m_min.slice(
      indiceHoje
    );

  const weathercodesFiltrados =
    clima.daily.weathercode.slice(
      indiceHoje
    );


  return (

    <>

      <Header />

      <div className="dashboard-container">

        <h1 className="dashboard-title">
          AppTempo Dashboard
        </h1>

        <div className="cidade-container">

          <h2>
            📍 {clima.cidade} - {estado}
          </h2>

          <div className="clima-atual">

            <dadosClima.icone
              className="icone-clima"
            />

            <p>
              {dadosClima.descricao}
            </p>

          </div>

        </div>

        <div className="cards-container">

          <div className="clima-card">

            <FaTemperatureHigh
              className="icone"
            />

            <h2>
              Temperatura
            </h2>

            <p className="info-clima">

              {
                clima.current_weather.temperature
              }°C

            </p>

          </div>

          <div className="clima-card">

            <WiStrongWind
              className="icone"
            />

            <h2>
              Vento
            </h2>

            <p className="info-clima">

              {
                clima.current_weather.windspeed
              } km/h

            </p>

          </div>

          <div className="clima-card">

            <WiRain
              className="icone"
            />

            <h2>
              Chuva
            </h2>

            <p className="info-clima">

              {
                clima.current_weather.weathercode >= 51
                  ? "Alta"
                  : "Baixa"
              }

            </p>

          </div>

          <div className="clima-card">

            <FaTint
              className="icone"
            />

            <h2>
              Umidade
            </h2>

            <p className="info-clima">

              {
                clima.hourly
                  ?.relative_humidity_2m?.[0]
                  ?? "--"
              }%

            </p>

          </div>

        </div>

        <div className="previsao-semanal">

          <h2>
            Previsão da Semana
          </h2>

          <div className="semana-container">

            {
              
              diasFiltrados.map(
                (
                  dia,
                  index
                ) => {

                  const dadosDia =
                    obterClima(
                      weathercodesFiltrados[index]
                    );

                  return (

                    <div
                      className="dia-card"
                      key={dia}
                    >

                      <h3>

                        {
            
                          new Date(dia+"T00:00:00")
                            .toLocaleDateString(
                              "pt-BR",
                              {
                                weekday: "short",
                              }
                            )
                        }

                      </h3>

                      <dadosDia.icone
                        className="icone-dia"
                      />

                      <p className="descricao-dia">

                        {
                          dadosDia.descricao
                        }

                      </p>

                      <p>

                        Máx:
                        {
                          maximasFiltradas[index]
                        }°C

                      </p>

                      <p>

                        Mín:
                        {
                          minimasFiltradas[index]
                        }°C

                      </p>

                    </div>
                  );
                }
              )
            }

          </div>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Dashboard;