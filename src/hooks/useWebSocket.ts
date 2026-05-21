import {
  useEffect,
  useState,
} from "react";

import type {
  DadosClima,
} from "../types/clima";

function useWebSocket(
  cidade: string,
  estado: string
) {

  const [clima, setClima] =
    useState<DadosClima | null>(
      null
    );

  useEffect(() => {

    const socket =
      new WebSocket(
        "ws://localhost:8080"
      );

    socket.onopen =
      () => {

        socket.send(
          JSON.stringify({
            cidade,
            estado,
          })
        );
      };

    socket.onmessage =
      (evento) => {

        const dados =
          JSON.parse(
            evento.data
          );

        setClima(dados);
      };

    return () => {

      socket.close();
    };

  }, [
    cidade,
    estado,
  ]);

  return clima;
}

export default useWebSocket;