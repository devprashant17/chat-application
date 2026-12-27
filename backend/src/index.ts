import { WebSocketServer, WebSocket } from "ws";

interface User{
    socket: WebSocket,
    room: string
}

let allSockets: User[] = [];

const wss = new WebSocketServer({ port: Number(process.env.PORT) || 8080 });

wss.on("connection", (socket) => {
    console.log("Client connected");

    socket.on("message", (message) => {
        try {
            const parsedMsg = JSON.parse(message.toString());

            if (parsedMsg.type === "join") {
                allSockets = allSockets.filter((x) => x.socket !== socket);
                allSockets.push({ socket, room: parsedMsg.payload.roomId });
                console.log("Joined:", parsedMsg.payload.roomId);
            }

            if (parsedMsg.type === "chat") {
                const room = allSockets.find((x) => x.socket === socket)?.room;
                if (room === undefined) return;

                allSockets.forEach((x) => {
                    if (x.room === room) x.socket.send(parsedMsg.payload.message);
                });
            }
        } catch (err) {
            console.log("Bad message:", err);
        }
    });

    socket.on("close", () => {
        allSockets = allSockets.filter((x) => x.socket !== socket);
        console.log("Client disconnected");
    });

    socket.on("error", console.error);
});