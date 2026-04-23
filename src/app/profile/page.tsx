"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { INITIAL_USER, INITIAL_FRIENDS } from '@/lib/mock-data';
import { Copy, Share2, Sparkles, LogOut, Settings, Camera, UserPlus } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function Profile() {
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
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 pb-6 border-b">
        <div className="relative group">
          <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full shadow-md hover:bg-primary/90 transition-colors">
            <Camera className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-headline font-bold">{user.name}</h1>
          <p className="text-muted-foreground">{user.email}</p>
          <div className="flex gap-2 mt-2">
            <Button size="sm" variant="outline" className="h-8">
              <Settings className="w-3.5 h-3.5 mr-1.5" />
              Edit Profile
            </Button>
            <Button size="sm" variant="ghost" className="h-8 text-destructive hover:text-destructive hover:bg-destructive/10">
              <LogOut className="w-3.5 h-3.5 mr-1.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Card className="shadow-sm border-none bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold text-primary flex items-center gap-2 uppercase tracking-wider">
                <Share2 className="w-4 h-4" />
                Your Referral
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between bg-white p-3 rounded-md border shadow-sm">
                <span className="font-mono font-bold">{user.referralCode}</span>
                <Button onClick={copyReferral} size="icon" variant="ghost" className="h-8 w-8 text-primary">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <Button asChild className="w-full bg-accent hover:bg-accent/90">
                <Link href="/referral-generator">
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Invite Gen
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-none bg-muted/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider">Account Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Referred Count</span>
                <span className="font-bold">{friends.length} users</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Rewards Earned</span>
                <span className="font-bold text-accent">$45.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Joined Since</span>
                <span className="font-bold">Jan 2024</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-headline flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-primary" />
                Network
              </CardTitle>
              <CardDescription>Track all the friends you've invited to ConnectFunds.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="divide-y">
                {friends.map((friend) => (
                  <div key={friend.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={friend.avatar} />
                        <AvatarFallback>{friend.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">{friend.name}</p>
                        <p className="text-xs text-muted-foreground">Member since {friend.joinDate}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">Active</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
