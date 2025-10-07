import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { auctions, categories, players, teams } from "@/lib/mock-data";
import { PlusCircle, Download, Upload } from "lucide-react";
import Image from "next/image";

export default function AdminPage() {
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
              <Button className="absolute right-6 top-6">
                <PlusCircle />
                Create Auction
              </Button>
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
                      <TableCell>{auction.startTime.toLocaleString()}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">Manage</Button>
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
              <Button className="absolute right-6 top-6">
                <PlusCircle />
                Add Team
              </Button>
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
                        <Button variant="outline" size="sm">Edit</Button>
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
                <Button variant="outline"><Upload /> Import CSV</Button>
                <Button><PlusCircle /> Add Player</Button>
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
                        <Button variant="outline" size="sm">Edit</Button>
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
              <Button className="absolute right-6 top-6">
                <PlusCircle />
                Add Category
              </Button>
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
                        <Button variant="outline" size="sm">Edit</Button>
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
