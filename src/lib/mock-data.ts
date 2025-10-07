import type { Player, Team, Category, Auction, Bid } from './types';

export const players: Player[] = [
  { id: 'P001', name: 'Virat Kohli', category: 'Batsman', basePrice: 200000, imageUrl: 'https://picsum.photos/seed/p1/400/400', status: 'available', stats: { matches: 237, runs: 13027, wickets: 4 } },
  { id: 'P002', name: 'Jasprit Bumrah', category: 'Bowler', basePrice: 200000, imageUrl: 'https://picsum.photos/seed/p2/400/400', status: 'available', stats: { matches: 162, runs: 1045, wickets: 255 } },
  { id: 'P003', name: 'Hardik Pandya', category: 'All-Rounder', basePrice: 150000, imageUrl: 'https://picsum.photos/seed/p3/400/400', status: 'available', stats: { matches: 123, runs: 2349, wickets: 101 } },
  { id: 'P004', name: 'KL Rahul', category: 'Wicketkeeper', basePrice: 180000, imageUrl: 'https://picsum.photos/seed/p4/400/400', status: 'available', stats: { matches: 120, runs: 4500, wickets: 0 } },
  { id: 'P005', name: 'Ravindra Jadeja', category: 'All-Rounder', basePrice: 170000, imageUrl: 'https://picsum.photos/seed/p5/400/400', status: 'sold', stats: { matches: 200, runs: 3500, wickets: 220 } },
  { id: 'P006', name: 'Rohit Sharma', category: 'Batsman', basePrice: 190000, imageUrl: 'https://picsum.photos/seed/p6/400/400', status: 'unsold', stats: { matches: 243, runs: 9837, wickets: 8 } },
  { id: 'P007', name: 'Shikhar Dhawan', category: 'Batsman', basePrice: 130000, imageUrl: 'https://picsum.photos/seed/p7/400/400', status: 'available', stats: { matches: 167, runs: 6795, wickets: 4 } },
  { id: 'P008', name: 'Yuzvendra Chahal', category: 'Bowler', basePrice: 120000, imageUrl: 'https://picsum.photos/seed/p8/400/400', status: 'available', stats: { matches: 145, runs: 70, wickets: 187 } },
];

export const teams: Team[] = [
  { id: 'T01', name: 'Hinjewadi Titans', owner: 'Admin User', budget: 1000000, totalSpent: 170000, logoUrl: 'https://picsum.photos/seed/t1/100/100', players: [players[4]] },
  { id: 'T02', name: 'Pashan Panthers', owner: 'Jane Doe', budget: 1200000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t2/100/100', players: [] },
  { id: 'T03', name: 'Baner Badshahs', owner: 'John Smith', budget: 950000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t3/100/100', players: [] },
  { id: 'T04', name: 'Wakad Warriors', owner: 'Emily White', budget: 1100000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t4/100/100', players: [] },
  { id: 'T05', name: 'Aundh Avengers', owner: 'Michael Green', budget: 1050000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t5/100/100', players: [] },
  { id: 'T06', name: 'Kothrud Kings', owner: 'Sarah Black', budget: 1150000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t6/100/100', players: [] },
];

export const categories: Category[] = [
  { id: 'C01', name: 'Batsman', minIncrement: 10000, description: 'Players who primarily specialize in batting.' },
  { id: 'C02', name: 'Bowler', minIncrement: 10000, description: 'Players who primarily specialize in bowling.' },
  { id: 'C03', name: 'All-Rounder', minIncrement: 15000, description: 'Players skilled in both batting and bowling.' },
  { id: 'C04', name: 'Wicketkeeper', minIncrement: 12000, description: 'Players who are also skilled wicketkeepers.' },
];

export const auctions: Auction[] = [
    { id: 'A01', name: 'HHPL 2024 Main Auction', status: 'running', startTime: new Date() },
    { id: 'A02', name: 'HHPL 2024 Mini Auction', status: 'scheduled', startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
    { id: 'A03', name: 'HHPL 2023 Archive', status: 'finished', startTime: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000) },
];

export const bids: Bid[] = [
    { id: 'B001', teamId: 'T02', teamName: 'Pashan Panthers', amount: 200000, timestamp: Date.now() - 30000 },
    { id: 'B002', teamId: 'T04', teamName: 'Wakad Warriors', amount: 210000, timestamp: Date.now() - 25000 },
    { id: 'B003', teamId: 'T02', teamName: 'Pashan Panthers', amount: 220000, timestamp: Date.now() - 20000 },
    { id: 'B004', teamId: 'T01', teamName: 'Hinjewadi Titans', amount: 230000, timestamp: Date.now() - 15000 },
];

export const mockAuctions: Auction[] = [
    { id: 'A01', name: 'HHPL 2024 Main Auction', status: 'running', startTime: new Date() },
    { id: 'A02', name: 'HHPL 2024 Mini Auction', status: 'scheduled', startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
    { id: 'A03', name: 'HHPL 2023 Archive', status: 'finished', startTime: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000) },
];
