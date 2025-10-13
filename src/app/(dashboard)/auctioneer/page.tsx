
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { players, bids as initialBids } from "@/lib/mock-data";
import type { Bid, Player } from "@/lib/types";
import { CheckCircle, Clock, Gavel, Pause, Play, Redo, SkipForward, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/lib/hooks/use-user";
import { useAuctionRealtime } from '@/lib/hooks/use-auction-realtime';
import { useRouter } from "next/navigation";

const getInitialHighestBid = (player: Player): Bid => ({
    id: `B-init-${player.id}`,
    teamId: '',
    teamName: 'Starting Bid',
    amount: player.basePrice,
    timestamp: Date.now()
});

export default function AuctioneerPage() {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState<Player>(players[currentPlayerIndex]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [currentHighestBid, setCurrentHighestBid] = useState<Bid>(getInitialHighestBid(currentPlayer));
  const [timeLeft, setTimeLeft] = useState(30);
  const [auctionStatus, setAuctionStatus] = useState<"running" | "paused" | "ended">("running");
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();
  const { sendUpdate, lastBid, sendBid } = useAuctionRealtime(
    (payload) => {
      // no-op for auctioneer updates
    },
    (payload) => {
      // A bidder placed a bid; if it's higher, update local highest bid
      if (payload?.bid && payload.bid.amount > currentHighestBid.amount) {
        setCurrentHighestBid(payload.bid);
        setBids((prev) => [...prev, payload.bid]);
        toast({ title: 'New bid', description: `New bid of ₹${payload.bid.amount.toLocaleString()} by ${payload.bid.teamName}` });
      }
    }
  );

  useEffect(() => {
    if (user === null) return;
    if (user?.role !== 'Auctioneer') {
      if (user?.role === 'Admin') router.push('/admin');
      else if (user?.role === 'Team Manager') router.push('/bidder');
      else router.push('/');
    }
  }, [user, router]);

  useEffect(() => {
    setCurrentPlayer(players[currentPlayerIndex]);
    setBids([]);
    setCurrentHighestBid(getInitialHighestBid(players[currentPlayerIndex]));
    setTimeLeft(30);
    setAuctionStatus('running');
    // Broadcast player change
    sendUpdate({ currentPlayerIndex, currentPlayer: players[currentPlayerIndex], currentHighestBid: getInitialHighestBid(players[currentPlayerIndex]), timeLeft: 30, auctionStatus: 'running' });
  }, [currentPlayerIndex]);


  useEffect(() => {
    if (auctionStatus === "running" && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && auctionStatus === "running") {
      setAuctionStatus("ended");
      toast({
        title: "Time's up!",
        description: `${currentPlayer.name} auction has ended.`,
      });
    }
  }, [timeLeft, auctionStatus, currentPlayer.name, toast]);

  // Broadcast on important state changes
  useEffect(() => {
    sendUpdate({ currentPlayerIndex, currentPlayer, currentHighestBid, timeLeft, auctionStatus });
  }, [currentPlayerIndex, currentPlayer, currentHighestBid, timeLeft, auctionStatus, sendUpdate]);

  const toggleAuctionStatus = () => {
    setAuctionStatus(prevStatus => (prevStatus === 'running' ? 'paused' : 'running'));
  };

  const resetTimer = () => {
    setTimeLeft(30);
    setAuctionStatus('running');
  };

  const handleMarkSold = () => {
    if (!currentHighestBid || currentHighestBid.teamName === 'Starting Bid') {
        toast({ variant: "destructive", title: "No valid bids placed!" });
        return;
    }
    setCurrentPlayer(prev => ({...prev, status: 'sold'}));
    setAuctionStatus('ended');
    toast({
        title: "Player Sold!",
        description: `${currentPlayer.name} sold to ${currentHighestBid.teamName} for ₹${currentHighestBid.amount.toLocaleString()}.`,
        className: "bg-green-600 border-green-600 text-white"
    });
  // Broadcast sold state
  sendUpdate({ currentPlayerIndex, currentPlayer: { ...currentPlayer, status: 'sold' }, currentHighestBid, auctionStatus: 'ended' });
  };

  const handleMarkUnsold = () => {
    setCurrentPlayer(prev => ({...prev, status: 'unsold'}));
    setAuctionStatus('ended');
    toast({
        title: "Player Unsold",
        description: `${currentPlayer.name} remains unsold.`,
        variant: "destructive"
    });
    sendUpdate({ currentPlayerIndex, currentPlayer: { ...currentPlayer, status: 'unsold' }, currentHighestBid, auctionStatus: 'ended' });
  };
  
  const handleNextPlayer = () => {
    setCurrentPlayerIndex(prevIndex => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= players.length) {
            toast({
                title: "End of Player List",
                description: "You have auctioned all available players.",
            });
            return prevIndex; // Or loop back with `return 0;`
        }
        return nextIndex;
    });
  };


  const timerColor = timeLeft <= 10 ? "text-destructive" : timeLeft <= 20 ? "text-yellow-500" : "text-green-500";

  return (
    <div className="container mx-auto grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-primary">Live Auction</CardTitle>
            <CardDescription>Currently auctioning: {currentPlayer.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Image
                src={currentPlayer.imageUrl}
                alt={currentPlayer.name}
                width={400}
                height={400}
                className="rounded-lg object-cover aspect-square"
                data-ai-hint="cricket player"
              />
              <div className="flex flex-col justify-between">
                <div>
                  <h2 className="text-4xl font-bold">{currentPlayer.name}</h2>
                  <p className="text-lg text-muted-foreground">{currentPlayer.category}</p>
                  <Separator className="my-4" />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Base Price</p>
                      <p className="font-semibold text-lg">₹{currentPlayer.basePrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Matches</p>
                      <p className="font-semibold text-lg">{currentPlayer.stats.matches}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Runs</p>
                      <p className="font-semibold text-lg">{currentPlayer.stats.runs.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Wickets</p>
                      <p className="font-semibold text-lg">{currentPlayer.stats.wickets}</p>
                    </div>
                  </div>
                </div>
                <Card className="mt-4 bg-card/50">
                    <CardHeader className="p-4">
                        <CardTitle className="text-lg text-accent">Auction Controls</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 grid grid-cols-2 lg:grid-cols-3 gap-2">
                        <Button variant="secondary" onClick={toggleAuctionStatus}><div className="flex items-center">{auctionStatus === 'running' ? <><Pause className="mr-1"/><span>Pause</span></> : <><Play className="mr-1"/><span>Resume</span></>}</div></Button>
                        <Button variant="secondary" onClick={handleNextPlayer}><SkipForward /> Next Player</Button>
                        <Button variant="secondary" onClick={resetTimer}><Redo /> Reset Timer</Button>
                        <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={handleMarkSold}><CheckCircle /> Mark Sold</Button>
                        <Button variant="destructive" onClick={handleMarkUnsold}><XCircle /> Mark Unsold</Button>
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
            <p className="text-6xl font-bold text-white animate-pulse">₹{currentHighestBid.amount.toLocaleString()}</p>
            <p className="mt-2 text-xl text-accent">{currentHighestBid.teamName}</p>
          </CardContent>
          <CardFooter className="flex justify-center items-center gap-2 p-4">
            <Clock className={`h-8 w-8 ${timerColor}`} />
            <p className={`text-4xl font-mono font-bold ${timerColor}`}>{timeLeft.toString().padStart(2, '0')}</p>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bid History</CardTitle>
          </CardHeader>
          <CardContent className="max-h-60 overflow-y-auto">
            <ul className="space-y-2">
              {[...bids].reverse().map((bid) => (
                <li key={bid.id} className="flex justify-between items-center text-sm p-2 rounded-md bg-card/50">
                  <span className="font-semibold">{bid.teamName}</span>
                  <span className="text-muted-foreground">₹{bid.amount.toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
