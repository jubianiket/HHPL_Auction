"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { supabase } from "@/lib/supabaseClient";

type AuctionUpdatePayload = {
  clientId?: string;
  currentPlayerIndex?: number;
  currentPlayer?: any;
  currentHighestBid?: any;
  timeLeft?: number;
  auctionStatus?: string;
};

type BidPayload = {
  clientId?: string;
  bid: any;
};

export function useAuctionRealtime(onUpdate?: (payload: AuctionUpdatePayload) => void, onBid?: (payload: BidPayload) => void) {
  const channelRef = useRef<any>(null);
  const clientIdRef = useRef<string>(Math.random().toString(36).slice(2));
  const [lastUpdate, setLastUpdate] = useState<AuctionUpdatePayload | null>(null);
  const [lastBid, setLastBid] = useState<BidPayload | null>(null);

  useEffect(() => {
    // Create or reuse a channel named 'auction' and listen for broadcast events
    const channel = supabase.channel("auction");

    ;(channel as any).on("broadcast", { event: "auction_update" }, (payload: AuctionUpdatePayload) => {
      if (payload?.clientId === clientIdRef.current) return; // ignore our own broadcasts
      setLastUpdate(payload);
      if (onUpdate) onUpdate(payload);
    });

    ;(channel as any).on("broadcast", { event: "bid" }, (payload: BidPayload) => {
      if (payload?.clientId === clientIdRef.current) return;
      setLastBid(payload);
      if (onBid) onBid(payload);
    });

  ;(channel as any).subscribe();
    channelRef.current = channel;

    return () => {
        try {
          ;(channel as any).unsubscribe();
        } catch (e) {
          // ignore
        }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendUpdate = useCallback((payload: AuctionUpdatePayload) => {
    const channel = channelRef.current;
    if (!channel) return;
    const p = { ...payload, clientId: clientIdRef.current };
    // @ts-ignore - using send for broadcast
    channel.send && channel.send({ type: "broadcast", event: "auction_update", payload: p });
    setLastUpdate(p);
  }, []);

  const sendBid = useCallback((bid: any) => {
    const channel = channelRef.current;
    if (!channel) return;
    const payload = { clientId: clientIdRef.current, bid };
    // @ts-ignore
    channel.send && channel.send({ type: "broadcast", event: "bid", payload });
    setLastBid(payload);
  }, []);

  return { lastUpdate, lastBid, sendUpdate, sendBid, clientId: clientIdRef.current };
}
