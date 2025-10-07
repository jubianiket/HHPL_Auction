export interface Player {
  id: string;
  name: string;
  category: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicketkeeper';
  basePrice: number;
  imageUrl: string;
  status: 'available' | 'sold' | 'unsold';
  stats: {
    matches: number;
    runs: number;
    wickets: number;
  };
}

export interface Team {
  id: string;
  name: string;
  owner: string;
  budget: number;
  totalSpent: number;
  logoUrl: string;
  players: Player[];
}

export interface Category {
  id: string;
  name: string;
  minIncrement: number;
  description: string;
}

export interface Bid {
  id: string;
  teamId: string;
  teamName: string;
  amount: number;
  timestamp: number;
}

export interface Auction {
  id: string;
  name: string;
  status: 'scheduled' | 'running' | 'finished';
  startTime: Date;
}
