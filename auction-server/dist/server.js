"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const path_1 = __importDefault(require("path"));
const socket_io_1 = require("socket.io");
const auctionManager_1 = require("./auctionManager");
const app = (0, express_1.default)();
const httpServer = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(httpServer, {
    cors: { origin: "http://localhost:5173" }, // frontend
});
//when inside src
// app.use(express.static(path.join(__dirname, "public")));
// outside src
app.use(express_1.default.static(path_1.default.join(__dirname, "../public")));
app.get("/", (req, res) => {
    res.send("Auction Server is running ");
});
app.get("/activity-json", (req, res) => {
    const auction = auctionManager_1.auctionManager.getAuction("auction-1");
    if (auction) {
        res.json(auction);
    }
    else {
        res.json({ message: "No active auction found" });
    }
});
io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
    socket.on("joinAuction", (auctionId) => {
        const auction = auctionManager_1.auctionManager.getAuction(auctionId);
        if (auction) {
            socket.join(auctionId);
            socket.emit("auctionState", auction);
        }
    });
    socket.on("placeBid", ({ auctionId, bidder, amount }) => {
        const updated = auctionManager_1.auctionManager.placeBid(auctionId, bidder, amount);
        if (updated) {
            io.to(auctionId).emit("auctionState", updated);
        }
    });
});
// push auction state every second
setInterval(() => {
    const auction = auctionManager_1.auctionManager.getAuction("auction-1");
    if (auction)
        io.to("auction-1").emit("auctionState", auction);
}, 1000);
httpServer.listen(4000, () => {
    console.log("Auction server running on http://localhost:4000");
});
