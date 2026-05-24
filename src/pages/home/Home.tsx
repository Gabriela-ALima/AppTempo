import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useState,
} from "react";

import {
  WiDayCloudy,
} from "react-icons/wi";

import useAuth
from "../../hooks/useAuth";

import Header
from "../../components/header/Header";

import Footer
from "../../components/footer/Footer";

import "./Home.css";

interface Cidade {

  cidade: string;

  estado: string;
}

function Home() {

  const navigate =
    useNavigate();

  const { login } =
    useAuth();

  const [cidade, setCidade] =
    useState("");

  const [estado, setEstado] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [senha, setSenha] =
    useState("");

  const [erro, setErro] =
    useState("");

  return (

    <>

      <Header />

      <div className="home-container">

        <div className="home-imagem">

          <WiDayCloudy
            className="icone-clima-home"
          />

          <h1>
            AppTempo
          </h1>

          <p>
            Acompanhe o clima da sua cidade
            em tempo real.
          </p>

        </div>

        <div className="home-formulario">

          <div className="formulario-card">

            <h2>
              Entrar
            </h2>

            <p className="subtitulo">
              Faça login para acessar
              o dashboard climático.
            </p>

            {
              erro && (
                <p className="mensagem-erro">
                  {erro}
                </p>
              )
            }

            <form
              onSubmit={async (evento) => {

                evento.preventDefault();

                setErro("");

                if (
                  !cidade ||
                  !estado ||
                  !email ||
                  !senha
                ) {

                  setErro(
                    "Preencha todos os campos"
                  );

                  return;
                }

                try {

                  const response =
                    await fetch(
                      `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1`
                    );

                  const dados =
                    await response.json();

                  if (!dados.results) {

                    setErro(
                      "Cidade não encontrada"
                    );

                    return;
                  }

                  login();

                  localStorage.setItem(
                    "cidade",
                    cidade
                  );

                  localStorage.setItem(
                    "estado",
                    estado
                  );

                  const historico: Cidade[] =
                    JSON.parse(
                      localStorage.getItem(
                        "historicoCidades"
                      ) || "[]"
                    );

                  const novaCidade = {
                    cidade,
                    estado,
                  };

                  const existe =
                    historico.some(
                      (item) =>
                        item.cidade === cidade &&
                        item.estado === estado
                    );

                  if (!existe) {

                    historico.push(
                      novaCidade
                    );

                    localStorage.setItem(
                      "historicoCidades",
                      JSON.stringify(
                        historico
                      )
                    );
                  }

                  navigate(
                    "/dashboard",
                    {
                      state: {
                        cidade,
                        estado,
                      },
                    }
                  );

                } catch {

                  setErro(
                    "Erro ao validar cidade"
                  );
                }
              }}
            >

              <input
                type="text"
                placeholder="Digite sua cidade"
                value={cidade}
                onChange={(evento) =>
                  setCidade(
                    evento.target.value
                  )
                }
              />

              <input
                type="text"
                placeholder="Digite o estado (RS)"
                value={estado}
                onChange={(evento) =>
                  setEstado(
                    evento.target.value
                  )
                }
              />

              <input
                type="email"
                placeholder="Digite seu email"
                value={email}
                onChange={(evento) =>
                  setEmail(
                    evento.target.value
                  )
                }
              />

              <input
                type="password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(evento) =>
                  setSenha(
                    evento.target.value
                  )
                }
              />

              <button type="submit">
                Entrar
              </button>

            </form>

            <div className="cadastro-link">

              <p>
                Ainda não possui conta?
              </p>

              <Link to="/register">
                Criar conta
              </Link>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Home;