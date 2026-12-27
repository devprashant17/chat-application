import {WebSocketServer,  WebSocket} from "ws";

const ws = new WebSocketServer({port:8080})

ws.on("connection", (socket) => {
  socket.on("message", (data) => {
    ws.clients.forEach((client) => {
      if (client !== socket && client.readyState === client.OPEN) {
        client.send(data.toString());
      }
    });
  });
});

