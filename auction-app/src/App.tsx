import { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io();
// fetch("/activity-json");

interface Bid {
  bidder: string;
  amount: number;
  time: string;
}

interface AuctionState {
  item: string;
  startingPrice: number;
  highestBid: number;
  timeLeft: number;
  bids: Bid[];
  winner: string | null;
}

export default function App() {
  const [auction, setAuction] = useState<AuctionState | null>(null);
  const [bidAmount, setBidAmount] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    socket.emit("joinAuction", "auction-1");
    socket.on("auctionState", (state: AuctionState) => setAuction(state));
    return () => {
      socket.off("auctionState");
    };
  }, []);

  const placeBid = () => {
    if (!auction || !name || !bidAmount) return;
    socket.emit("placeBid", {
      auctionId: "auction-1",
      bidder: name,
      amount: parseInt(bidAmount),
    });
    setBidAmount("");
  };

  if (!auction) return <div>Loading...</div>;

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow rounded-xl">
      <h1 className="text-2xl font-bold mb-4">🔥 Live Auction</h1>

      <h2 className="text-xl">Auction Item: {auction.item}</h2>
      <p>Starting Price: ₹{auction.startingPrice}</p>

      {auction.timeLeft > 0 ? (
        <>
          <p className="mt-2">⏳ Time Left: {auction.timeLeft}s</p>
          <p className="font-bold text-lg">💰 Current Bid: ₹{auction.highestBid}</p>

          <input
            type="text"
            placeholder="Your Name"
            className="border p-2 mt-2 w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter your bid"
            className="border p-2 mt-2 w-full"
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
          />
          <button
            onClick={placeBid}
            className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
          >
            Place Bid
          </button>
        </>
      ) : (
        <h2 className="text-red-600 text-xl mt-4">
          🏆 Winner: {auction.winner}
        </h2>
      )}

      <h3 className="mt-4 text-lg font-semibold">📜 Bid History</h3>
      <ul className="list-disc pl-5">
        {auction.bids.length === 0 && <li>No bids yet.</li>}
        {auction.bids.map((bid, i) => (
          <li key={i}>
            {bid.bidder} - ₹{bid.amount} at {bid.time}
          </li>
        ))}
      </ul>
    </div>
  );
}
