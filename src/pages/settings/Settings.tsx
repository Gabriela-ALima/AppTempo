import {
  useEffect,
  useState,
} from "react";

import Header
from "../../components/header/Header";

import Footer
from "../../components/footer/Footer";

import "./Settings.css";

function Settings() {

  const [
    cidadePadrao,
    setCidadePadrao,
  ] = useState(
    localStorage.getItem(
      "cidadePadrao"
    ) || ""
  );

  const [
    estadoPadrao,
    setEstadoPadrao,
  ] = useState(
    localStorage.getItem(
      "estadoPadrao"
    ) || ""
  );

  const [
    temperatura,
    setTemperatura,
  ] = useState(
    localStorage.getItem(
      "temperatura"
    ) || "Celsius (°C)"
  );

  const [
    tema,
    setTema,
  ] = useState(
    localStorage.getItem(
      "tema"
    ) || "Claro"
  );

  const [
    mensagem,
    setMensagem,
  ] = useState("");

  useEffect(() => {

    const temaSalvo =
      localStorage.getItem(
        "tema"
      );

    if (
      temaSalvo === "Escuro"
    ) {

      document.body.classList.add(
        "dark"
      );

    } else {

      document.body.classList.remove(
        "dark"
      );
    }

  }, []);

  function salvarConfiguracoes() {

    localStorage.setItem(
      "cidadePadrao",
      cidadePadrao
    );

    localStorage.setItem(
      "estadoPadrao",
      estadoPadrao
    );

    localStorage.setItem(
      "temperatura",
      temperatura
    );

    localStorage.setItem(
      "tema",
      tema
    );

    if (
      tema === "Escuro"
    ) {

      document.body.classList.add(
        "dark"
      );

    } else {

      document.body.classList.remove(
        "dark"
      );
    }

    setMensagem(
      "Configurações salvas!"
    );
  }

  return (

    <>

      <Header />

      <div className="settings-container">

        <div className="settings-card">

          <h1>
            Configurações
          </h1>

          <p>
            Personalize sua experiência.
          </p>

          <label>
            Cidade padrão
          </label>

          <input
            type="text"
            placeholder="Cidade"
            value={cidadePadrao}
            onChange={(evento) =>
              setCidadePadrao(
                evento.target.value
              )
            }
          />

          <label>
            Estado padrão
          </label>

          <input
            type="text"
            placeholder="Estado"
            value={estadoPadrao}
            onChange={(evento) =>
              setEstadoPadrao(
                evento.target.value
              )
            }
          />

          <label>
            Unidade de temperatura
          </label>

          <select
            value={temperatura}
            onChange={(evento) =>
              setTemperatura(
                evento.target.value
              )
            }
          >

            <option>
              Celsius (°C)
            </option>

            <option>
              Fahrenheit (°F)
            </option>

          </select>

          <label>
            Tema
          </label>

          <select
            value={tema}
            onChange={(evento) =>
              setTema(
                evento.target.value
              )
            }
          >

            <option>
              Claro
            </option>

            <option>
              Escuro
            </option>

          </select>

          <button
            onClick={
              salvarConfiguracoes
            }
          >
            Salvar Configurações
          </button>

          {
            mensagem && (
              <p className="mensagem-sucesso">
                {mensagem}
              </p>
            )
          }

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Settings;