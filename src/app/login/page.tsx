
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HhplLogo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Set default values only on the client-side after initial render
    setEmail("test@example.com");
    setPassword("password");
  }, []);


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <div className="mb-8 flex items-center gap-4 text-2xl font-bold text-primary">
        <HhplLogo className="h-12 w-12" />
        <h1>HHPL Auction Maestro</h1>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Select your role to proceed to the dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="m@example.com" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
           <p className="text-xs text-muted-foreground">For demonstration purposes, click a role to continue.</p>
          <Button className="w-full" asChild>
            <Link href="/admin">Login as Admin</Link>
          </Button>
          <Button className="w-full" variant="secondary" asChild>
            <Link href="/auctioneer">Login as Auctioneer</Link>
          </Button>
          <Button className="w-full" variant="outline" asChild>
             <Link href="/bidder">Login as Team Manager</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
