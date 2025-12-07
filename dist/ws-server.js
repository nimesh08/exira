var Server = require("socket.io").Server;
var PORT = process.env.PORT || 3001;
var io = new Server(parseInt(PORT), {
    cors: {
        origin: "*",
    },
});
console.log("WebSocket server running on port 3001");
io.on("connection", function (socket) {
    console.log("Client connected:", socket.id);
    socket.on("invest", function (data) {
        console.log("Investment received:", data);
        // Broadcast to all clients
        io.emit("project-updated", data);
    });
    socket.on("disconnect", function () {
        console.log("Client disconnected:", socket.id);
    });
});
