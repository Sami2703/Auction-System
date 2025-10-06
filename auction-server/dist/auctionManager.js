"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auctionManager = void 0;
class AuctionManager {
    constructor() {
        this.auctions = {};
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
    getAuction(id) {
        return this.auctions[id] || null;
    }
    placeBid(auctionId, bidder, amount) {
        const auction = this.auctions[auctionId];
        if (!auction)
            return null;
        if (amount > auction.highestBid && auction.timeLeft > 0) {
            const bid = {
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
exports.auctionManager = new AuctionManager();
