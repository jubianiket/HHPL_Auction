"use client"

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
import { players, teams, categories } from "@/lib/mock-data";

// Simulate sold data
const results = players.map((player, index) => {
    const isSold = player.status === 'sold' || (index % 3 === 0 && player.status !== 'unsold');
    const sellingTeam = teams[index % teams.length];
    return {
        ...player,
        status: isSold ? 'sold' : player.status,
        soldTo: isSold ? sellingTeam.name : '-',
        soldPrice: isSold ? player.basePrice + Math.floor(Math.random() * 10) * 10000 : 0,
    }
});


export default function ResultsPage() {
    const [filteredResults, setFilteredResults] = useState(results);
    const [teamFilter, setTeamFilter] = useState("all");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    const handleFilterChange = (filterType: string, value: string) => {
        let newFilters = { team: teamFilter, category: categoryFilter, status: statusFilter };
        if (filterType === 'team') {
            setTeamFilter(value);
            newFilters.team = value;
        }
        if (filterType === 'category') {
            setCategoryFilter(value);
            newFilters.category = value;
        }
        if (filterType === 'status') {
            setStatusFilter(value);
            newFilters.status = value;
        }

        let filtered = results;
        if (newFilters.team !== 'all') {
            filtered = filtered.filter(p => p.soldTo === newFilters.team);
        }
        if (newFilters.category !== 'all') {
            filtered = filtered.filter(p => p.category === newFilters.category);
        }
        if (newFilters.status !== 'all') {
            filtered = filtered.filter(p => p.status === newFilters.status);
        }
        setFilteredResults(filtered);
    }

  return (
    <div className="container mx-auto">
      <h1 className="mb-6 text-3xl font-bold text-primary">Auction Results</h1>
      <Card>
        <CardHeader>
          <CardTitle>HHPL 2024 Player List</CardTitle>
            <div className="flex gap-4 mt-4">
                <Select onValueChange={(value) => handleFilterChange('team', value)} value={teamFilter}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by Team" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Teams</SelectItem>
                        {teams.map(t => <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>)}
                    </SelectContent>
                </Select>
                 <Select onValueChange={(value) => handleFilterChange('category', value)} value={categoryFilter}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by Category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map(c => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                    </SelectContent>
                </Select>
                 <Select onValueChange={(value) => handleFilterChange('status', value)} value={statusFilter}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="sold">Sold</SelectItem>
                        <SelectItem value="unsold">Unsold</SelectItem>
                        <SelectItem value="available">Available</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Player</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Base Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Sold To</TableHead>
                <TableHead>Sold Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResults.map((player) => (
                <TableRow key={player.id}>
                  <TableCell className="flex items-center gap-3">
                    <Image src={player.imageUrl} alt={player.name} width={40} height={40} className="rounded-full" data-ai-hint="cricket player" />
                    <span className="font-medium">{player.name}</span>
                  </TableCell>
                  <TableCell>{player.category}</TableCell>
                  <TableCell>₹{player.basePrice.toLocaleString()}</TableCell>
                  <TableCell><span className={`px-2 py-1 rounded-full text-xs capitalize ${player.status === 'available' ? 'bg-blue-500/20 text-blue-400' : player.status === 'sold' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{player.status}</span></TableCell>
                  <TableCell>{player.soldTo}</TableCell>
                  <TableCell className="font-semibold">{player.soldPrice > 0 ? `₹${player.soldPrice.toLocaleString()}` : '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
