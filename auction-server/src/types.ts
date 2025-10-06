export type Bid = {
  bidder: string;
  amount: number;
  time: string;
};

export type AuctionState = {
  item: string;
  startingPrice: number;
  highestBid: number;
  highestBidder: string | null;
  timeLeft: number;
  bids: Bid[];
  winner: string | null;
};
