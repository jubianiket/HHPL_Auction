import type { Player, Team, Category, Auction, Bid } from './types';

export const players: Player[] = [
  { id: '00000000-0000-0000-0000-000000000101', name: 'Virat Kohli', category: 'Batsman', basePrice: 200000, imageUrl: 'https://picsum.photos/seed/p1/400/400', status: 'available', stats: { matches: 237, runs: 13027, wickets: 4 } },
  { id: '00000000-0000-0000-0000-000000000102', name: 'Jasprit Bumrah', category: 'Bowler', basePrice: 200000, imageUrl: 'https://picsum.photos/seed/p2/400/400', status: 'available', stats: { matches: 162, runs: 1045, wickets: 255 } },
  { id: '00000000-0000-0000-0000-000000000103', name: 'Hardik Pandya', category: 'All-Rounder', basePrice: 150000, imageUrl: 'https://picsum.photos/seed/p3/400/400', status: 'available', stats: { matches: 123, runs: 2349, wickets: 101 } },
  { id: '00000000-0000-0000-0000-000000000104', name: 'KL Rahul', category: 'Wicketkeeper', basePrice: 180000, imageUrl: 'https://picsum.photos/seed/p4/400/400', status: 'available', stats: { matches: 120, runs: 4500, wickets: 0 } },
  { id: '00000000-0000-0000-0000-000000000105', name: 'Ravindra Jadeja', category: 'All-Rounder', basePrice: 170000, imageUrl: 'https://picsum.photos/seed/p5/400/400', status: 'sold', stats: { matches: 200, runs: 3500, wickets: 220 } },
  { id: '00000000-0000-0000-0000-000000000106', name: 'Rohit Sharma', category: 'Batsman', basePrice: 190000, imageUrl: 'https://picsum.photos/seed/p6/400/400', status: 'unsold', stats: { matches: 243, runs: 9837, wickets: 8 } },
  { id: '00000000-0000-0000-0000-000000000107', name: 'Shikhar Dhawan', category: 'Batsman', basePrice: 130000, imageUrl: 'https://picsum.photos/seed/p7/400/400', status: 'available', stats: { matches: 167, runs: 6795, wickets: 4 } },
  { id: '00000000-0000-0000-0000-000000000108', name: 'Yuzvendra Chahal', category: 'Bowler', basePrice: 120000, imageUrl: 'https://picsum.photos/seed/p8/400/400', status: 'available', stats: { matches: 145, runs: 70, wickets: 187 } },
];

export const teams: Team[] = [
  { id: '00000000-0000-0000-0000-000000000001', name: 'Hinjewadi Titans', owner: 'Admin User', budget: 1000000, totalSpent: 170000, logoUrl: 'https://picsum.photos/seed/t1/100/100', players: [players[4]] },
  { id: '00000000-0000-0000-0000-000000000002', name: 'Pashan Panthers', owner: 'Jane Doe', budget: 1200000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t2/100/100', players: [] },
  { id: '00000000-0000-0000-0000-000000000003', name: 'Baner Badshahs', owner: 'John Smith', budget: 950000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t3/100/100', players: [] },
  { id: '00000000-0000-0000-0000-000000000004', name: 'Wakad Warriors', owner: 'Emily White', budget: 1100000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t4/100/100', players: [] },
  { id: '00000000-0000-0000-0000-000000000005', name: 'Aundh Avengers', owner: 'Michael Green', budget: 1050000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t5/100/100', players: [] },
  { id: '00000000-0000-0000-0000-000000000006', name: 'Kothrud Kings', owner: 'Sarah Black', budget: 1150000, totalSpent: 0, logoUrl: 'https://picsum.photos/seed/t6/100/100', players: [] },
];

export const categories: Category[] = [
  { id: '00000000-0000-0000-0000-000000000301', name: 'Batsman', minIncrement: 10000, description: 'Players who primarily specialize in batting.' },
  { id: '00000000-0000-0000-0000-000000000302', name: 'Bowler', minIncrement: 10000, description: 'Players who primarily specialize in bowling.' },
  { id: '00000000-0000-0000-0000-000000000303', name: 'All-Rounder', minIncrement: 15000, description: 'Players skilled in both batting and bowling.' },
  { id: '00000000-0000-0000-0000-000000000304', name: 'Wicketkeeper', minIncrement: 12000, description: 'Players who are also skilled wicketkeepers.' },
];

export const auctions: Auction[] = [
    { id: '00000000-0000-0000-0000-000000000201', name: 'HHPL 2024 Main Auction', status: 'running', startTime: new Date() },
    { id: '00000000-0000-0000-0000-000000000202', name: 'HHPL 2024 Mini Auction', status: 'scheduled', startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
    { id: '00000000-0000-0000-0000-000000000203', name: 'HHPL 2023 Archive', status: 'finished', startTime: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000) },
];

export const bids: Bid[] = [
    { id: '00000000-0000-0000-0000-000000000401', teamId: '00000000-0000-0000-0000-000000000002', teamName: 'Pashan Panthers', amount: 200000, timestamp: Date.now() - 30000 },
    { id: '00000000-0000-0000-0000-000000000402', teamId: '00000000-0000-0000-0000-000000000004', teamName: 'Wakad Warriors', amount: 210000, timestamp: Date.now() - 25000 },
    { id: '00000000-0000-0000-0000-000000000403', teamId: '00000000-0000-0000-0000-000000000002', teamName: 'Pashan Panthers', amount: 220000, timestamp: Date.now() - 20000 },
    { id: '00000000-0000-0000-0000-000000000404', teamId: '00000000-0000-0000-0000-000000000001', teamName: 'Hinjewadi Titans', amount: 230000, timestamp: Date.now() - 15000 },
];

export const mockAuctions: Auction[] = [
    { id: 'A01', name: 'HHPL 2024 Main Auction', status: 'running', startTime: new Date() },
    { id: 'A02', name: 'HHPL 2024 Mini Auction', status: 'scheduled', startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
    { id: 'A03', name: 'HHPL 2023 Archive', status: 'finished', startTime: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000) },
];
