import {
  useEffect,
  useState,
} from "react";

import type {
  DadosClima,
} from "../types/clima";

function useWebSocket() {

  const [clima, setClima] =
    useState<DadosClima | null>(null);

  useEffect(() => {

    const socket =
      new WebSocket(
        "ws://localhost:8080"
      );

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

  }, []);

  return clima;
}

export default useWebSocket;