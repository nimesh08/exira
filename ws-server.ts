const { Server } = require("socket.io");

const PORT = process.env.PORT || 3001;
const io = new Server(parseInt(PORT as string), {
    cors: {
        origin: "*",
    },
});

console.log("WebSocket server running on port 3001");

io.on("connection", (socket: any) => {
    console.log("Client connected:", socket.id);

    socket.on("invest", (data: any) => {
        console.log("Investment received:", data);
        // Broadcast to all clients
        io.emit("project-updated", data);
    });

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
});
