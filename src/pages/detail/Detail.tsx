import {
  useLocation,
} from "react-router-dom";

import Header
from "../../components/header/Header";

import Footer
from "../../components/footer/Footer";

import useWebSocket
from "../../hooks/useWebSocket";

import {
  obterClima,
} from "../../utils/clima";

import {
  FaTemperatureHigh,
  FaTint,
} from "react-icons/fa";

import {
  WiStrongWind,
  WiDayCloudy,
  WiRain,
} from "react-icons/wi";

import "./Detail.css";

function Detail() {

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
    !clima.current_weather
  ) {

    return (

      <div className="carregando-detail">

        <WiDayCloudy
          className="icone-loading"
        />

        <p>
          Carregando detalhes...
        </p>

      </div>
    );
  }

  const dadosClima =
    obterClima(
      clima.current_weather.weathercode
    );

  return (

    <>

      <Header />

      <div className="detail-container">

        <h1>
          Detalhes do Clima
        </h1>

        <div className="detail-card">

          <dadosClima.icone
            className="detail-icone"
          />

          <h2>
            {cidade} - {estado}
          </h2>

          <p className="descricao-detail">
            {dadosClima.descricao}
          </p>

          <div className="detail-info">

            <div className="info-item">

              <FaTemperatureHigh />

              <span>
                {
                  clima.current_weather.temperature
                }°C
              </span>

            </div>

            <div className="info-item">

              <WiStrongWind />

              <span>
                {
                  clima.current_weather.windspeed
                } km/h
              </span>

            </div>

            <div className="info-item">

              <FaTint />

              <span>

                {
                  clima.hourly
                    ?.relative_humidity_2m?.[0]
                    ?? "--"
                }%

              </span>

            </div>

            <div className="info-item">

              <WiRain />

              <span>

                {
                  clima.current_weather.weathercode >= 51
                    ? "Alta"
                    : "Baixa"
                }

              </span>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Detail;