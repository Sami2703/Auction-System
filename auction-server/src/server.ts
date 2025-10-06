import express from "express";
import { createServer } from "http";
import path from "path";
import { Server } from "socket.io";
import { auctionManager } from "./auctionManager";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: { origin: "http://localhost:5173" }, // frontend
});

//when inside src
// app.use(express.static(path.join(__dirname, "public")));

// outside src
app.use(express.static(path.join(__dirname, "../public")));


app.get("/", (req, res) => {
  res.send("Auction Server is running ");
});

app.get("/activity-json", (req, res) => {
  const auction = auctionManager.getAuction("auction-1");
  res.json(auction || { message: "No active auction found" });
});


io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("joinAuction", (auctionId: string) => {
    const auction = auctionManager.getAuction(auctionId);
    if (auction) {
      socket.join(auctionId);
      socket.emit("auctionState", auction);
    }
  });

  socket.on("placeBid", ({ auctionId, bidder, amount }) => {
    const updated = auctionManager.placeBid(auctionId, bidder, amount);
    if (updated) {
      io.to(auctionId).emit("auctionState", updated);
    }
  });
});

// push auction state every second
setInterval(() => {
  const auction = auctionManager.getAuction("auction-1");
  if (auction) io.to("auction-1").emit("auctionState", auction);
}, 1000);


httpServer.listen(4000, () => {
  console.log("Auction server running on http://localhost:4000");
});
