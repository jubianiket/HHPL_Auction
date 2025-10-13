
"use client";

import { useState, useEffect } from "react";
import { createTeam, updateTeam } from "@/app/actions/teams";
import { createPlayer, updatePlayer } from "@/app/actions/players";
import { useUser } from "@/lib/hooks/use-user";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { auctions as initialAuctions, categories as initialCategories, players as initialPlayers, teams as initialTeams } from "@/lib/mock-data";
import { PlusCircle, Download, Upload } from "lucide-react";
import Image from "next/image";
import type { Auction, Player, Team, Category } from "@/lib/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";

export default function AdminPage() {
  const [auctions, setAuctions] = useState<Auction[]>(initialAuctions);
  const [newAuction, setNewAuction] = useState<{name: string, startTime: string}>({ name: "", startTime: "" });
  const [editingAuction, setEditingAuction] = useState<Auction | null>(null);
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [newTeam, setNewTeam] = useState({ name: "", owner: "", budget: "" });
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [newPlayer, setNewPlayer] = useState({ name: "", category: "" as any as Player['category'], basePrice: "" });
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [newCategory, setNewCategory] = useState({ name: "", minIncrement: "", description: "" });
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const { user } = useUser();
  const router = useRouter();

  // Redirect away if the user is not an Admin
  useEffect(() => {
    if (user === null) return; // not loaded / not signed in -> other logic handles this
    if (user?.role !== "Admin") {
      // Send them to their proper dashboard
      if (user?.role === "Auctioneer") router.push('/auctioneer');
      else if (user?.role === "Team Manager") router.push('/bidder');
      else router.push('/');
    }
  }, [user, router]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleCreateAuction = () => {
    if (!newAuction.name || !newAuction.startTime) return;
    const newAuctionData: Auction = {
      id: `A${Date.now()}`,
      name: newAuction.name,
      status: 'scheduled',
      startTime: new Date(newAuction.startTime),
    };
    setAuctions([...auctions, newAuctionData]);
    setNewAuction({ name: "", startTime: "" });
  };
  
   const handleUpdateAuction = () => {
    if (!editingAuction) return;
    setAuctions(auctions.map(a => a.id === editingAuction.id ? editingAuction : a));
    setEditingAuction(null);
    toast({
      title: "Auction Updated",
      description: `${editingAuction.name} has been updated.`,
    });
  };

  const handleAddTeam = async () => {
    if (!newTeam.name || !newTeam.budget || !user?.id) {
      toast({
        title: "Missing Information",
        description: "Please fill out all team details.",
        variant: "destructive",
      })
      return
    }

    try {
      const createdTeam = await createTeam({
        name: newTeam.name,
        budget: Number(newTeam.budget),
        manager_id: user.id,
      })

      setTeams([...teams, { ...createdTeam, players: [], totalSpent: 0 }])
      setNewTeam({ name: "", owner: "", budget: "" })
      
      toast({
        title: "Team Created",
        description: `${createdTeam.name} has been created.`,
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    }
  };
  
  const handleUpdateTeam = async () => {
    if (!editingTeam) return

    try {
      const updatedTeam = await updateTeam(editingTeam.id, {
        name: editingTeam.name,
        budget: editingTeam.budget,
      })

      setTeams(teams.map(t => t.id === editingTeam.id ? { ...t, ...updatedTeam } : t))
      setEditingTeam(null)
      
      toast({
        title: "Team Updated",
        description: `${updatedTeam.name} has been updated.`,
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    }
  };

  const handleAddPlayer = async () => {
    if (!newPlayer.name || !newPlayer.category || !newPlayer.basePrice) {
      toast({
        title: "Missing Information",
        description: "Please fill out all player details.",
        variant: "destructive",
      })
      return
    }

    try {
      const createdPlayer = await createPlayer({
        name: newPlayer.name,
        base_price: Number(newPlayer.basePrice),
        status: "unsold",
      })

      setPlayers([createdPlayer, ...players])
  setNewPlayer({ name: "", category: "" as any as Player['category'], basePrice: "" })
      
      toast({
        title: "Player Added",
        description: `${createdPlayer.name} has been added to the player pool.`,
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    }
  };

  const handleUpdatePlayer = async () => {
    if (!editingPlayer) return

    try {
      const updatedPlayer = await updatePlayer(editingPlayer.id, {
        name: editingPlayer.name,
        base_price: editingPlayer.basePrice,
        status: editingPlayer.status,
      })

      setPlayers(players.map(p => p.id === editingPlayer.id ? { ...p, ...updatedPlayer } : p))
      setEditingPlayer(null)
      
      toast({
        title: "Player Updated",
        description: `${updatedPlayer.name} has been updated.`,
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    }
  };

  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.minIncrement || !newCategory.description) return;
    const newCategoryData: Category = {
        id: `C${Date.now()}`,
        name: newCategory.name,
        minIncrement: Number(newCategory.minIncrement),
        description: newCategory.description,
    };
    setCategories([...categories, newCategoryData]);
    setNewCategory({ name: "", minIncrement: "", description: "" });
    toast({
        title: "Category Added",
        description: `${newCategoryData.name} has been added.`,
    });
  };

  const handleUpdateCategory = () => {
    if (!editingCategory) return;
    setCategories(categories.map(c => c.id === editingCategory.id ? editingCategory : c));
    setEditingCategory(null);
    toast({
        title: "Category Updated",
        description: `${editingCategory.name} has been updated.`,
    });
  };
  
  const toDateTimeLocal = (date: Date) => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };


  return (
    <div className="container mx-auto">
      <h1 className="mb-6 text-3xl font-bold text-primary">Admin Dashboard</h1>
      <Tabs defaultValue="auctions">
        <TabsList className="mb-4">
          <TabsTrigger value="auctions">Auctions</TabsTrigger>
          <TabsTrigger value="teams">Teams</TabsTrigger>
          <TabsTrigger value="players">Players</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="auctions">
          <Card>
            <CardHeader>
              <CardTitle>Auction Management</CardTitle>
              <CardDescription>Create and manage auctions.</CardDescription>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="absolute right-6 top-6">
                    <PlusCircle />
                    Create Auction
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Auction</DialogTitle>
                    <DialogDescription>
                      Fill in the details for the new auction.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">
                        Name
                      </Label>
                      <Input id="name" value={newAuction.name} onChange={(e) => setNewAuction({...newAuction, name: e.target.value})} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="startTime" className="text-right">
                        Start Time
                      </Label>
                      <Input id="startTime" type="datetime-local" value={newAuction.startTime} onChange={(e) => setNewAuction({...newAuction, startTime: e.target.value})} className="col-span-3" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleCreateAuction}>Save Auction</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Start Time</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auctions.map((auction) => (
                    <TableRow key={auction.id}>
                      <TableCell>{auction.name}</TableCell>
                      <TableCell><span className={`px-2 py-1 rounded-full text-xs capitalize ${auction.status === 'running' ? 'bg-green-500/20 text-green-400' : auction.status === 'scheduled' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-gray-500/20 text-gray-400'}`}>{auction.status}</span></TableCell>
                      <TableCell>{isClient ? auction.startTime.toLocaleString() : '...'}</TableCell>
                      <TableCell>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline" size="sm" onClick={() => setEditingAuction(auction)}>Manage</Button>
                            </DialogTrigger>
                            {editingAuction && editingAuction.id === auction.id && (
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Edit Auction</DialogTitle>
                                        <DialogDescription>
                                            Update the details for {editingAuction.name}.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="edit-auction-name" className="text-right">
                                                Name
                                            </Label>
                                            <Input id="edit-auction-name" value={editingAuction.name} onChange={(e) => setEditingAuction({...editingAuction, name: e.target.value})} className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="edit-auction-status" className="text-right">
                                                Status
                                            </Label>
                                            <Select value={editingAuction.status} onValueChange={(value: Auction['status']) => setEditingAuction({...editingAuction, status: value})}>
                                                <SelectTrigger className="col-span-3">
                                                    <SelectValue placeholder="Select a status" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="scheduled">Scheduled</SelectItem>
                                                    <SelectItem value="running">Running</SelectItem>
                                                    <SelectItem value="finished">Finished</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="edit-auction-startTime" className="text-right">
                                                Start Time
                                            </Label>
                                            <Input id="edit-auction-startTime" type="datetime-local" value={toDateTimeLocal(editingAuction.startTime)} onChange={(e) => setEditingAuction({...editingAuction, startTime: new Date(e.target.value)})} className="col-span-3" />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setEditingAuction(null)}>Cancel</Button>
                                        <Button onClick={handleUpdateAuction}>Save Changes</Button>
                                    </DialogFooter>
                                </DialogContent>
                            )}
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="teams">
            <Card>
                <CardHeader>
                <CardTitle>Team Management</CardTitle>
                <CardDescription>Add and manage teams.</CardDescription>
                <Dialog>
                    <DialogTrigger asChild>
                    <Button className="absolute right-6 top-6">
                        <PlusCircle />
                        Add Team
                    </Button>
                    </DialogTrigger>
                    <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Team</DialogTitle>
                        <DialogDescription>
                        Fill in the details for the new team.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="team-name" className="text-right">
                            Name
                        </Label>
                        <Input id="team-name" value={newTeam.name} onChange={(e) => setNewTeam({...newTeam, name: e.target.value})} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="team-owner" className="text-right">
                            Owner
                        </Label>
                        <Input id="team-owner" value={newTeam.owner} onChange={(e) => setNewTeam({...newTeam, owner: e.target.value})} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="team-budget" className="text-right">
                            Budget
                        </Label>
                        <Input id="team-budget" type="number" value={newTeam.budget} onChange={(e) => setNewTeam({...newTeam, budget: e.target.value})} className="col-span-3" />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleAddTeam}>Add Team</Button>
                    </DialogFooter>
                    </DialogContent>
                </Dialog>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Logo</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>Budget</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {teams.map((team) => (
                        <TableRow key={team.id}>
                        <TableCell>
                            <Image src={team.logoUrl} alt={team.name} width={40} height={40} className="rounded-full" data-ai-hint="team logo" />
                        </TableCell>
                        <TableCell>{team.name}</TableCell>
                        <TableCell>{team.owner}</TableCell>
                        <TableCell>₹{team.budget.toLocaleString()}</TableCell>
                        <TableCell>
                           <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="sm" onClick={() => setEditingTeam(team)}>Edit</Button>
                                </DialogTrigger>
                                {editingTeam && editingTeam.id === team.id && (
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Edit Team</DialogTitle>
                                        <DialogDescription>
                                        Update the details for {editingTeam.name}.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="edit-team-name" className="text-right">
                                            Name
                                        </Label>
                                        <Input id="edit-team-name" value={editingTeam.name} onChange={(e) => setEditingTeam({...editingTeam, name: e.target.value})} className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="edit-team-owner" className="text-right">
                                            Owner
                                        </Label>
                                        <Input id="edit-team-owner" value={editingTeam.owner} onChange={(e) => setEditingTeam({...editingTeam, owner: e.target.value})} className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="edit-team-budget" className="text-right">
                                            Budget
                                        </Label>
                                        <Input id="edit-team-budget" type="number" value={editingTeam.budget} onChange={(e) => setEditingTeam({...editingTeam, budget: Number(e.target.value)})} className="col-span-3" />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setEditingTeam(null)}>Cancel</Button>
                                        <Button onClick={handleUpdateTeam}>Save Changes</Button>
                                    </DialogFooter>
                                </DialogContent>
                                )}
                            </Dialog>
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="players">
          <Card>
            <CardHeader>
              <CardTitle>Player Management</CardTitle>
              <CardDescription>Add, import, and manage players.</CardDescription>
              <div className="absolute right-6 top-6 flex gap-2">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline"><Upload /> Import CSV</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Import Players via CSV</DialogTitle>
                            <DialogDescription>
                                This feature is coming soon. You'll be able to upload a CSV file to bulk-add players.
                            </DialogDescription>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button><PlusCircle /> Add Player</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Player</DialogTitle>
                        <DialogDescription>Fill in the details for the new player.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="player-name" className="text-right">Name</Label>
                            <Input id="player-name" value={newPlayer.name} onChange={(e) => setNewPlayer({...newPlayer, name: e.target.value})} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="player-category" className="text-right">Category</Label>
                            <Select onValueChange={(value: Player['category']) => setNewPlayer({...newPlayer, category: value})}>
                                <SelectTrigger className="col-span-3">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map(c => <SelectItem key={c.id} value={c.name as any}>{c.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="player-basePrice" className="text-right">Base Price</Label>
                            <Input id="player-basePrice" type="number" value={newPlayer.basePrice} onChange={(e) => setNewPlayer({...newPlayer, basePrice: e.target.value})} className="col-span-3" />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleAddPlayer}>Add Player</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Base Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {players.map((player) => (
                    <TableRow key={player.id}>
                      <TableCell>
                        <Image src={player.imageUrl} alt={player.name} width={40} height={40} className="rounded-full" data-ai-hint="cricket player" />
                      </TableCell>
                      <TableCell>{player.name}</TableCell>
                      <TableCell>{player.category}</TableCell>
                      <TableCell>₹{player.basePrice.toLocaleString()}</TableCell>
                      <TableCell><span className={`px-2 py-1 rounded-full text-xs capitalize ${player.status === 'available' ? 'bg-blue-500/20 text-blue-400' : player.status === 'sold' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{player.status}</span></TableCell>
                      <TableCell>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline" size="sm" onClick={() => setEditingPlayer(player)}>Edit</Button>
                            </DialogTrigger>
                            {editingPlayer && editingPlayer.id === player.id && (
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Edit Player</DialogTitle>
                                    <DialogDescription>
                                    Update the details for {editingPlayer.name}.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="edit-player-name" className="text-right">
                                            Name
                                        </Label>
                                        <Input id="edit-player-name" value={editingPlayer.name} onChange={(e) => setEditingPlayer({...editingPlayer, name: e.target.value})} className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="edit-player-category" className="text-right">
                                            Category
                                        </Label>
                                        <Select value={editingPlayer.category} onValueChange={(value: Player['category']) => setEditingPlayer({...editingPlayer, category: value})}>
                                            <SelectTrigger className="col-span-3">
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categories.map(c => <SelectItem key={c.id} value={c.name as any}>{c.name}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="edit-player-basePrice" className="text-right">
                                            Base Price
                                        </Label>
                                        <Input id="edit-player-basePrice" type="number" value={editingPlayer.basePrice} onChange={(e) => setEditingPlayer({...editingPlayer, basePrice: Number(e.target.value)})} className="col-span-3" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setEditingPlayer(null)}>Cancel</Button>
                                    <Button onClick={handleUpdatePlayer}>Save Changes</Button>
                                </DialogFooter>
                            </DialogContent>
                            )}
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <CardTitle>Category Management</CardTitle>
              <CardDescription>Define player categories and bidding rules.</CardDescription>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="absolute right-6 top-6">
                            <PlusCircle />
                            Add Category
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Category</DialogTitle>
                            <DialogDescription>
                                Fill in the details for the new category.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="category-name" className="text-right">Name</Label>
                                <Input id="category-name" value={newCategory.name} onChange={(e) => setNewCategory({...newCategory, name: e.target.value})} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="category-min-increment" className="text-right">Min. Increment</Label>
                                <Input id="category-min-increment" type="number" value={newCategory.minIncrement} onChange={(e) => setNewCategory({...newCategory, minIncrement: e.target.value})} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="category-description" className="text-right">Description</Label>
                                <Textarea id="category-description" value={newCategory.description} onChange={(e) => setNewCategory({...newCategory, description: e.target.value})} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleAddCategory}>Add Category</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Minimum Increment</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell>{category.name}</TableCell>
                      <TableCell>₹{category.minIncrement.toLocaleString()}</TableCell>
                      <TableCell>{category.description}</TableCell>
                      <TableCell>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline" size="sm" onClick={() => setEditingCategory(category)}>Edit</Button>
                            </DialogTrigger>
                            {editingCategory && editingCategory.id === category.id && (
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Edit Category</DialogTitle>
                                        <DialogDescription>
                                            Update the details for {editingCategory.name}.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="edit-category-name" className="text-right">Name</Label>
                                            <Input id="edit-category-name" value={editingCategory.name} onChange={(e) => setEditingCategory({...editingCategory, name: e.target.value})} className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="edit-category-min-increment" className="text-right">Min. Increment</Label>
                                            <Input id="edit-category-min-increment" type="number" value={editingCategory.minIncrement} onChange={(e) => setEditingCategory({...editingCategory, minIncrement: Number(e.target.value)})} className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="edit-category-description" className="text-right">Description</Label>
                                            <Textarea id="edit-category-description" value={editingCategory.description} onChange={(e) => setEditingCategory({...editingCategory, description: e.target.value})} className="col-span-3" />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setEditingCategory(null)}>Cancel</Button>
                                        <Button onClick={handleUpdateCategory}>Save Changes</Button>
                                    </DialogFooter>
                                </DialogContent>
                            )}
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

    