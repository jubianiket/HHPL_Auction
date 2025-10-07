"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { getAISuggestion } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { players, bids as initialBids } from "@/lib/mock-data";
import type { Bid, Player } from "@/lib/types";
import { AlertCircle, BrainCircuit, CheckCircle, Clock, Gavel, Pause, Play, Redo, SkipForward, XCircle } from "lucide-react";

const currentAuctionPlayer = players[0];
const highestBid = initialBids[initialBids.length - 1];

export default function AuctioneerPage() {
  const [bids, setBids] = useState<Bid[]>(initialBids);
  const [currentHighestBid, setCurrentHighestBid] = useState<Bid>(highestBid);
  const [timeLeft, setTimeLeft] = useState(30);
  const [auctionStatus, setAuctionStatus] = useState<"running" | "paused" | "ended">("running");
  const [aiSuggestion, setAiSuggestion] = useState<{ suggestedIncrement: number; reason: string } | null>(null);
  const [isSuggestionLoading, setIsSuggestionLoading] = useState(false);

  useEffect(() => {
    if (auctionStatus !== "running" || timeLeft === 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime > 0 ? prevTime - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, auctionStatus]);

  const handleGetSuggestion = async () => {
    setIsSuggestionLoading(true);
    const suggestion = await getAISuggestion({
      category: currentAuctionPlayer.category,
      basePrice: currentAuctionPlayer.basePrice,
      currentBid: currentHighestBid.amount,
    });
    setAiSuggestion(suggestion);
    setIsSuggestionLoading(false);
  };

  const timerColor = timeLeft <= 10 ? "text-destructive" : timeLeft <= 20 ? "text-yellow-500" : "text-green-500";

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
              <div className="flex flex-col justify-between">
                <div>
                  <h2 className="text-4xl font-bold">{currentAuctionPlayer.name}</h2>
                  <p className="text-lg text-muted-foreground">{currentAuctionPlayer.category}</p>
                  <Separator className="my-4" />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Base Price</p>
                      <p className="font-semibold text-lg">₹{currentAuctionPlayer.basePrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Matches</p>
                      <p className="font-semibold text-lg">{currentAuctionPlayer.stats.matches}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Runs</p>
                      <p className="font-semibold text-lg">{currentAuctionPlayer.stats.runs.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Wickets</p>
                      <p className="font-semibold text-lg">{currentAuctionPlayer.stats.wickets}</p>
                    </div>
                  </div>
                </div>
                <Card className="mt-4 bg-card/50">
                    <CardHeader className="p-4">
                        <CardTitle className="text-lg text-accent">Auction Controls</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 grid grid-cols-2 lg:grid-cols-3 gap-2">
                        <Button variant="secondary" onClick={() => setAuctionStatus(auctionStatus === 'running' ? 'paused' : 'running')}><Gavel/>{auctionStatus === 'running' ? <Pause/> : <Play/>}{auctionStatus === 'running' ? 'Pause' : 'Resume'}</Button>
                        <Button variant="secondary"><SkipForward /> Next Player</Button>
                        <Button variant="secondary"><Redo /> Reset Timer</Button>
                        <Button className="bg-green-600 hover:bg-green-700 text-white"><CheckCircle /> Mark Sold</Button>
                        <Button variant="destructive"><XCircle /> Mark Unsold</Button>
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

        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleGetSuggestion} disabled={isSuggestionLoading}>
              <BrainCircuit />
              {isSuggestionLoading ? "Thinking..." : "Suggest Bid Increment"}
            </Button>
          </DialogTrigger>
          {aiSuggestion && (
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-accent"><BrainCircuit /> AI Bid Suggestion</DialogTitle>
                <DialogDescription>
                  Based on the player's profile and current bid, here's a strategic suggestion.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 space-y-4">
                <div className="text-center">
                    <p className="text-muted-foreground">Suggested Increment</p>
                    <p className="text-4xl font-bold text-primary">+ ₹{aiSuggestion.suggestedIncrement.toLocaleString()}</p>
                </div>
                <div>
                    <p className="font-semibold">Reasoning:</p>
                    <p className="text-sm text-muted-foreground p-3 bg-muted rounded-md">{aiSuggestion.reason}</p>
                </div>
              </div>
            </DialogContent>
          )}
        </Dialog>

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
