import { WebSocketServer, WebSocket } from "ws";
const ws = new WebSocketServer({ port: 8080 });
let userCount = 0;
let allSockets = [];
ws.on('connection', (socket) => {
    allSockets.push(socket);
    userCount++;
    console.log("User Connected #" + userCount);
    socket.on("message", (msg) => {
        let i = 0;
        allSockets.forEach(element => {
            i++;
            element.send("Someone: " + msg.toString());
        });
    });
});
//# sourceMappingURL=index.js.map