import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useState,
} from "react";

import {
  WiDaySunny,
} from "react-icons/wi";

import Header
from "../../components/header/Header";

import Footer
from "../../components/footer/Footer";

import "./Register.css";

function Register() {

  const navigate =
    useNavigate();

  const [nome, setNome] =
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

      <div className="register-container">

        <div className="register-imagem">

          <WiDaySunny
            className="icone-register"
          />

          <h1>
            AppTempo
          </h1>

          <p>
            Crie sua conta para acessar
            previsões climáticas.
          </p>

        </div>

        <div className="register-formulario">

          <div className="register-card">

            <h2>
              Criar Conta
            </h2>

            {
              erro && (
                <p className="mensagem-erro">
                  {erro}
                </p>
              )
            }

            <form
              onSubmit={(evento) => {

                evento.preventDefault();

                setErro("");

                if (
                  !nome ||
                  !email ||
                  !senha
                ) {

                  setErro(
                    "Preencha todos os campos"
                  );

                  return;
                }

                const usuario = {
                  nome,
                  email,
                  senha,
                };

                localStorage.setItem(
                  "usuario",
                  JSON.stringify(
                    usuario
                  )
                );

                alert(
                  "Cadastro realizado com sucesso!"
                );

                navigate("/");
              }}
            >

              <input
                type="text"
                placeholder="Digite seu nome"
                value={nome}
                onChange={(evento) =>
                  setNome(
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
                Cadastrar
              </button>

            </form>

            <div className="voltar-login">

              <p>
                Já possui conta?
              </p>

              <Link to="/">
                Voltar para login
              </Link>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Register;