import { useEffect, useRef } from "react";
import { API_URL } from "../service/api";

// Mantém um WebSocket aberto e chama onEvent a cada aviso (e ao reconectar)
export function useRealtime(onEvent) {
  const handler = useRef(onEvent);

  useEffect(() => {
    handler.current = onEvent;
  });

  useEffect(() => {
    let socket;
    let retry;
    let closed = false;

    function connect() {
      socket = new WebSocket(`${API_URL.replace(/^http/, "ws")}/ws`);

      socket.onopen = () => {
        socket.send(JSON.stringify({ token: localStorage.getItem("token") }));
        handler.current(); // recupera o que chegou enquanto estava desconectado
      };
      socket.onmessage = () => handler.current();
      socket.onclose = (event) => {
        // 4001 = token inválido ou expirado: não adianta tentar de novo
        if (!closed && event.code !== 4001) retry = setTimeout(connect, 3000);
      };
    }

    connect();

    return () => {
      closed = true;
      clearTimeout(retry);
      socket.close();
    };
  }, []);
}
