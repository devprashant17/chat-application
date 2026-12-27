import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

function sendCount() {
  const data = JSON.stringify({ count: wss.clients.size });
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) client.send(data);
  });
}

wss.on("connection", (socket) => {
  sendCount();
  socket.on("close", sendCount);

  socket.on("message", (data) => {
    wss.clients.forEach((client) => {
      if (client !== socket && client.readyState === WebSocket.OPEN) {
        client.send(data.toString());
      }
    });
  });
});