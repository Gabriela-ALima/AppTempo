import {
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import Header
from "../../components/header/Header";

import Footer
from "../../components/footer/Footer";

import "./List.css";

interface Cidade {

  cidade: string;

  estado: string;
}

function List() {

  const [
    cidades,
    setCidades,
  ] = useState<Cidade[]>(() => {

    const historicoString =
      localStorage.getItem(
        "historicoCidades"
      );

    if (!historicoString) {

      return [];
    }

    return JSON.parse(
      historicoString
    );
  });

  function removerCidade(
    cidadeRemover: string,
    estadoRemover: string
  ) {

    const atualizado =
      cidades.filter(
        (item) =>
          !(
            item.cidade === cidadeRemover &&
            item.estado === estadoRemover
          )
      );

    setCidades(
      atualizado
    );

    localStorage.setItem(
      "historicoCidades",
      JSON.stringify(
        atualizado
      )
    );
  }

  return (

    <>

      <Header />

      <div className="list-container">

        <h1>
          Histórico de Cidades
        </h1>

        <div className="list-cards">

          {
            cidades.length === 0 ? (

              <p>
                Nenhuma cidade salva.
              </p>

            ) : (

              cidades.map(
                (
                  item,
                  index
                ) => (

                  <div
                    className="cidade-card"
                    key={index}
                  >

                    <h2>
                      {item.cidade}
                    </h2>

                    <p>
                      {item.estado}
                    </p>

                    <div className="card-botoes">

                      <Link
                        to={`/detail/${item.cidade}`}
                        state={{
                          cidade:
                            item.cidade,
                          estado:
                            item.estado,
                        }}
                      >
                        Ver detalhes
                      </Link>

                      <button
                        onClick={() =>
                          removerCidade(
                            item.cidade,
                            item.estado
                          )
                        }
                      >
                        Remover
                      </button>

                    </div>

                  </div>
                )
              )
            )
          }

        </div>

      </div>

      <Footer />

    </>
  );
}

export default List;