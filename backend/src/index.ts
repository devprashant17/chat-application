import { WebSocketServer, WebSocket } from "ws";

interface User{
    socket: WebSocket,
    room: string
}

let allSockets: User[] = [];

const wss = new WebSocketServer({ port: Number(process.env.PORT) || 8080 });

wss.on("connection", (socket) => {

    socket.on("message", (message) => {
        const parsedMsg = JSON.parse(message as unknown as string);

        if(parsedMsg.type==="join"){
            allSockets.push({
                socket,
                room: parsedMsg.payload.roomId
            });

        }

        if(parsedMsg.type==="chat"){
            const currentUserRoom = allSockets.find((x)=>x.socket==socket)?.room;
            
            allSockets.forEach(element => {
                if(element.room == currentUserRoom){
                    element.socket.send(parsedMsg.payload.message);
                }
            });

        }
    });
});