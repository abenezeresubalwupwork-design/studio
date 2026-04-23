"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowUpRight, ArrowDownLeft, Landmark, CreditCard, Banknote } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function Transactions() {
  const [loading, setLoading] = useState(false);

  const handleTransaction = (e: React.FormEvent, type: 'Deposit' | 'Withdraw') => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Transaction Successful",
        description: `${type} of funds is being processed. It will reflect in your balance shortly.`,
      });
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-headline font-bold">Manage Funds</h1>
        <p className="text-muted-foreground">Securely add or remove funds from your account.</p>
      </div>

      <Tabs defaultValue="deposit" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-14 bg-muted/50 p-1">
          <TabsTrigger value="deposit" className="text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">
            <ArrowDownLeft className="w-4 h-4 mr-2" />
            Deposit
          </TabsTrigger>
          <TabsTrigger value="withdraw" className="text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">
            <ArrowUpRight className="w-4 h-4 mr-2" />
            Withdraw
          </TabsTrigger>
        </TabsList>

        <TabsContent value="deposit">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Landmark className="text-primary w-5 h-5" />
                Deposit Funds
              </CardTitle>
              <CardDescription>Select your payment method and enter the amount you wish to deposit.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => handleTransaction(e, 'Deposit')} className="space-y-6">
                <div className="grid grid-cols-3 gap-3">
                  <button type="button" className="flex flex-col items-center justify-center p-4 border rounded-xl hover:border-primary hover:bg-primary/5 transition-all focus:ring-2 focus:ring-primary ring-offset-2">
                    <CreditCard className="w-6 h-6 mb-2 text-primary" />
                    <span className="text-xs font-semibold">Card</span>
                  </button>
                  <button type="button" className="flex flex-col items-center justify-center p-4 border rounded-xl hover:border-primary hover:bg-primary/5 transition-all">
                    <Banknote className="w-6 h-6 mb-2 text-primary" />
                    <span className="text-xs font-semibold">Transfer</span>
                  </button>
                  <button type="button" className="flex flex-col items-center justify-center p-4 border rounded-xl hover:border-primary hover:bg-primary/5 transition-all">
                    <Landmark className="w-6 h-6 mb-2 text-primary" />
                    <span className="text-xs font-semibold">Wallet</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deposit-amount">Amount ($)</Label>
                  <Input id="deposit-amount" type="number" placeholder="0.00" min="10" required className="text-lg h-12" />
                </div>

                <Button type="submit" className="w-full h-12 text-base font-bold" disabled={loading}>
                  {loading ? "Processing..." : "Confirm Deposit"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="withdraw">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowUpRight className="text-destructive w-5 h-5" />
                Withdraw Funds
              </CardTitle>
              <CardDescription>Withdraw your available balance to your linked bank account.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => handleTransaction(e, 'Withdraw')} className="space-y-6">
                <div className="p-4 bg-muted/50 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                      <Landmark className="text-primary w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Chase Savings</p>
                      <p className="text-xs text-muted-foreground">**** 4432</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" type="button" className="text-primary">Change</Button>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <Label htmlFor="withdraw-amount">Amount ($)</Label>
                    <span className="text-xs text-muted-foreground">Available: $2,450.75</span>
                  </div>
                  <Input id="withdraw-amount" type="number" placeholder="0.00" min="10" required className="text-lg h-12" />
                </div>

                <Button type="submit" variant="destructive" className="w-full h-12 text-base font-bold" disabled={loading}>
                  {loading ? "Processing..." : "Confirm Withdrawal"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
