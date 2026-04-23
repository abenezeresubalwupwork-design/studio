"use client"

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Edit, Save, X, ShieldAlert, User, DollarSign } from 'lucide-react';
import { ALL_USERS, User as UserType } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export default function AdminPage() {
  const [users, setUsers] = useState<UserType[]>(ALL_USERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingUser, setEditingUser] = useState<UserType | null>(null);
  const [newBalance, setNewBalance] = useState<string>("");

  const filteredUsers = useMemo(() => {
    return users.filter(user => 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  const handleEditClick = (user: UserType) => {
    setEditingUser(user);
    setNewBalance(user.balance.toString());
  };

  const handleSaveBalance = () => {
    if (!editingUser) return;
    
    const balanceNum = parseFloat(newBalance);
    if (isNaN(balanceNum)) {
      toast({
        variant: "destructive",
        title: "Invalid amount",
        description: "Please enter a valid number for the balance."
      });
      return;
    }

    setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, balance: balanceNum } : u));
    setEditingUser(null);
    toast({
      title: "User Updated",
      description: `Balance for ${editingUser.name} has been updated to $${balanceNum.toFixed(2)}.`
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6 border-destructive/20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-headline font-bold">Admin Console</h1>
            <p className="text-muted-foreground">Manage ConnectFunds user base and accounts.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by ID, Name..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-secondary/20 border-none">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase text-muted-foreground">Total Users</p>
            <p className="text-3xl font-bold">{users.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-secondary/20 border-none">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase text-muted-foreground">Total Managed Funds</p>
            <p className="text-3xl font-bold text-primary">
              ${users.reduce((acc, u) => acc + u.balance, 0).toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-none">
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>View all users and modify account details.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden md:table-cell">Email</TableHead>
                  <TableHead className="hidden md:table-cell">Referral Code</TableHead>
                  <TableHead className="text-right">Balance</TableHead>
                  <TableHead className="text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-mono text-xs">{user.id}</TableCell>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{user.email}</TableCell>
                    <TableCell className="hidden md:table-cell font-mono">{user.referralCode}</TableCell>
                    <TableCell className="text-right font-bold text-primary">
                      ${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button variant="ghost" size="icon" onClick={() => handleEditClick(user)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredUsers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No users found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Balance Dialog */}
      <Dialog open={!!editingUser} onOpenChange={(open) => !open && setEditingUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User Balance</DialogTitle>
            <DialogDescription>
              Adjusting balance for {editingUser?.name} ({editingUser?.id})
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="balance">New Balance ($)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="balance" 
                  type="number" 
                  step="0.01" 
                  className="pl-9"
                  value={newBalance}
                  onChange={(e) => setNewBalance(e.target.value)}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingUser(null)}>Cancel</Button>
            <Button onClick={handleSaveBalance}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
