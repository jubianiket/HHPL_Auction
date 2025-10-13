
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { players, teams, bids as initialBids, categories } from "@/lib/mock-data";
import type { Bid, Player, Team } from "@/lib/types";
import { Clock, Gavel } from "lucide-react";
import { useUser } from "@/lib/hooks/use-user";
import { useRouter } from "next/navigation";
import { useAuctionRealtime } from '@/lib/hooks/use-auction-realtime';

const currentAuctionPlayer = players[0];
const myTeam = teams[1];
const highestBid = initialBids[initialBids.length - 1];

export default function BidderPage() {
  const [bids, setBids] = useState<Bid[]>(initialBids);
  const [currentHighestBid, setCurrentHighestBid] = useState<Bid>(highestBid);
  const [team, setTeam] = useState<Team>(myTeam);
  const [timeLeft, setTimeLeft] = useState(30);
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();
  const { lastUpdate, lastBid, sendBid } = useAuctionRealtime(
    (payload) => {
      if (!payload) return;
      if (payload.currentPlayerIndex !== undefined) {
        // sync current player index and info
        // NOTE: this example uses mock players array; in a real app you'd fetch by id
      }
      if (payload.currentHighestBid) {
        setCurrentHighestBid(payload.currentHighestBid);
      }
      if (payload.timeLeft !== undefined) {
        setTimeLeft(payload.timeLeft);
      }
    },
    (payload) => {
      if (!payload) return;
      if (payload.bid) {
        setBids((prev) => [...prev, payload.bid]);
        setCurrentHighestBid(payload.bid);
        toast({ title: 'New bid', description: `New bid of ₹${payload.bid.amount.toLocaleString()} by ${payload.bid.teamName}` });
      }
    }
  );

  useEffect(() => {
    if (user === null) return;
    if (user?.role !== 'Team Manager') {
      if (user?.role === 'Admin') router.push('/admin');
      else if (user?.role === 'Auctioneer') router.push('/auctioneer');
      else router.push('/');
    }
  }, [user, router]);

  const bidIncrement = categories.find(c => c.name === currentAuctionPlayer.category)?.minIncrement ?? 10000;

  useEffect(() => {
    if (timeLeft === 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime > 0 ? prevTime - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handlePlaceBid = async (amount: number) => {
    if (amount <= currentHighestBid.amount) {
      toast({
        variant: "destructive",
        title: "Bid Too Low",
        description: `Your bid must be higher than ₹${currentHighestBid.amount.toLocaleString()}.`,
      });
      return;
    }
    if (amount > team.budget - team.totalSpent) {
        toast({
            variant: "destructive",
            title: "Insufficient Budget",
            description: `Your bid exceeds your remaining budget.`,
        });
        return;
    }

    const newBid: Bid = {
      id: `B${Date.now()}`,
      teamId: team.id,
      teamName: team.name,
      amount: amount,
      timestamp: Date.now(),
    };

    toast({
        title: "Bid Placed!",
        description: `You placed a bid of ₹${amount.toLocaleString()}.`,
    });

    const newBids = [...bids, newBid];
    setBids(newBids);
    setCurrentHighestBid(newBid);
    // broadcast the bid to other clients (auctioneer + other bidders)
    sendBid(newBid);
  };

  const timerColor = timeLeft <= 10 ? "text-destructive" : timeLeft <= 20 ? "text-yellow-500" : "text-green-500";
  const budgetSpentPercentage = (team.totalSpent / team.budget) * 100;

  return (
    <div className="container mx-auto grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
         <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-primary">Live Auction</CardTitle>
            <CardDescription>Currently auctioning: {currentAuctionPlayer.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Image
                src={currentAuctionPlayer.imageUrl}
                alt={currentAuctionPlayer.name}
                width={400}
                height={400}
                className="rounded-lg object-cover aspect-square"
                data-ai-hint="cricket player"
              />
              <div className="flex flex-col justify-center">
                  <h2 className="text-4xl font-bold">{currentAuctionPlayer.name}</h2>
                  <p className="text-lg text-muted-foreground">{currentAuctionPlayer.category}</p>
                  <Separator className="my-4" />
                  <div className="text-sm">
                      <p className="text-muted-foreground">Base Price</p>
                      <p className="font-semibold text-lg">₹{currentAuctionPlayer.basePrice.toLocaleString()}</p>
                  </div>
                  <Card className="mt-6 bg-card/50">
                    <CardHeader className="p-4">
                        <CardTitle className="text-lg text-accent">Place Your Bid</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                        <Button className="w-full" onClick={() => handlePlaceBid(currentHighestBid.amount + bidIncrement)}>
                           <Gavel /> Bid
                       </Button>
                    </CardContent>
                  </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="bg-primary/10 border-primary/50 text-center">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Current Bid</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-6xl font-bold text-white">₹{currentHighestBid.amount.toLocaleString()}</p>
            <p className="mt-2 text-xl text-accent">{currentHighestBid.teamName}</p>
          </CardContent>
          <CardFooter className="flex justify-center items-center gap-2 p-4">
            <Clock className={`h-8 w-8 ${timerColor}`} />
            <p className={`text-4xl font-mono font-bold ${timerColor}`}>{timeLeft.toString().padStart(2, '0')}</p>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{team.name}</CardTitle>
            <CardDescription>Your Team Status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div>
                <div className="flex justify-between text-sm mb-1">
                    <p className="text-muted-foreground">Remaining Budget</p>
                    <p className="font-semibold">₹{(team.budget - team.totalSpent).toLocaleString()}</p>
                </div>
                <Progress value={100 - budgetSpentPercentage} />
                <div className="flex justify-between text-xs mt-1">
                    <p>Spent: ₹{team.totalSpent.toLocaleString()}</p>
                    <p>Total: ₹{team.budget.toLocaleString()}</p>
                </div>
             </div>
             <div>
                <h4 className="font-semibold mb-2">Players Purchased</h4>
                {team.players.length > 0 ? (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                        {team.players.map(p => <li key={p.id}>{p.name}</li>)}
                    </ul>
                ) : (
                    <p className="text-sm text-muted-foreground">No players purchased yet.</p>
                )}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
