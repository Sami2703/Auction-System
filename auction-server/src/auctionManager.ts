import { AuctionState, Bid } from "./types";

class AuctionManager {
  private auctions: Record<string, AuctionState> = {};

  constructor() {
    // Create one sample auction
    this.auctions["auction-1"] = {
      item: "Furniture Coffee Table",
      startingPrice: 1000,
      highestBid: 1000,
      highestBidder: null,
      timeLeft: 60,
      bids: [],
      winner: null,
    };

    // Countdown every second
    setInterval(() => {
      for (const id in this.auctions) {
        const auction = this.auctions[id];
        if (auction.timeLeft > 0) {
          auction.timeLeft -= 1;
          if (auction.timeLeft === 0) {
            auction.winner = auction.highestBidder
              ? `${auction.highestBidder} (₹${auction.highestBid})`
              : "No Winner (No bids placed)";
            console.log(`🏆 Auction ${id} ended! Winner: ${auction.winner}`);
          }
        }
      }
    }, 1000);
  }

  getAuction(id: string): AuctionState | null {
    return this.auctions[id] || null;
  }

  placeBid(auctionId: string, bidder: string, amount: number): AuctionState | null {
    const auction = this.auctions[auctionId];
    if (!auction) return null;

    if (amount > auction.highestBid && auction.timeLeft > 0) {
      const bid: Bid = {
        bidder,
        amount,
        time: new Date().toLocaleTimeString(),
      };
      auction.highestBid = amount;
      auction.highestBidder = bidder;
      auction.bids.unshift(bid);
    }

    return auction;
  }
}

export const auctionManager = new AuctionManager();
