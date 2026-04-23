"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet, Users, Share2, TrendingUp, ChevronRight, Copy } from 'lucide-react';
import { INITIAL_USER, INITIAL_FRIENDS } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';

export default function Home() {
  const [user] = useState(INITIAL_USER);
  const [friends] = useState(INITIAL_FRIENDS);

  const copyReferral = () => {
    navigator.clipboard.writeText(user.referralCode);
    toast({
      title: "Copied!",
      description: "Referral code copied to clipboard.",
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-foreground">Welcome back, {user.name}</h1>
          <p className="text-muted-foreground">Manage your funds and connections effortlessly.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="hidden sm:flex">
            <Link href="/profile">View Profile</Link>
          </Button>
          <Button asChild>
            <Link href="/transactions">Deposit Funds</Link>
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Balance Card */}
        <Card className="bg-primary text-white border-none shadow-lg md:col-span-2 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          <CardHeader className="relative">
            <CardDescription className="text-white/80 font-medium">Total Balance</CardDescription>
            <CardTitle className="text-4xl sm:text-5xl font-bold font-headline">
              ${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-between items-end relative">
            <div className="flex items-center gap-2 text-white/90 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+12.5% this month</span>
            </div>
            <Wallet className="w-12 h-12 text-white/20" />
          </CardContent>
        </Card>

        {/* Referral Quick Card */}
        <Card className="border-none shadow-md bg-accent text-white overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Spread the word
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-white/90">Invite friends and earn rewards when they join ConnectFunds.</p>
            <div className="flex items-center bg-white/20 rounded-md p-3 justify-between">
              <span className="font-mono font-bold tracking-widest">{user.referralCode}</span>
              <Button onClick={copyReferral} size="icon" variant="ghost" className="h-8 w-8 hover:bg-white/20">
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <Button asChild variant="secondary" className="w-full font-semibold">
              <Link href="/referral-generator">AI Invite Generator</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Friends Section */}
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-xl font-headline flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Referred Friends
              </CardTitle>
              <CardDescription>Friends who joined via your link</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/profile" className="text-primary hover:text-primary/80">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {friends.map((friend) => (
                <div key={friend.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-background">
                      <AvatarImage src={friend.avatar} alt={friend.name} />
                      <AvatarFallback>{friend.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold">{friend.name}</p>
                      <p className="text-xs text-muted-foreground">Joined {friend.joinDate}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              ))}
              {friends.length === 0 && (
                <div className="text-center py-6 text-muted-foreground italic">
                  No friends joined yet. Start sharing!
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Tips */}
        <Card className="shadow-sm border-l-4 border-l-accent">
          <CardHeader>
            <CardTitle className="text-xl font-headline">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-background rounded-lg flex gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                  <TrendingUp className="text-green-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">Interest Earned</p>
                  <p className="text-xs text-muted-foreground">Your account balance increased by $2.40 today.</p>
                </div>
              </div>
              <div className="p-3 bg-background rounded-lg flex gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <Wallet className="text-blue-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">Deposit Successful</p>
                  <p className="text-xs text-muted-foreground">You deposited $500.00 yesterday at 4:30 PM.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
