"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Send, Copy, RotateCcw, MessageSquareQuote } from 'lucide-react';
import { generateReferralMessage } from '@/ai/flows/ai-referral-message-generator';
import { INITIAL_USER } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

export default function ReferralGenerator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [formData, setFormData] = useState({
    platform: 'WhatsApp',
    tone: 'Friendly',
    friendBenefits: 'Earn a $10 bonus on your first deposit!',
    balanceBenefits: 'I get a small commission at no cost to you.'
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await generateReferralMessage({
        userName: INITIAL_USER.name,
        referralCode: INITIAL_USER.referralCode,
        platformPreferences: formData.platform as any,
        tone: formData.tone as any,
        friendBenefits: formData.friendBenefits,
        balanceBenefits: formData.balanceBenefits
      });
      setResult(response.message);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Something went wrong while creating your message."
      });
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    toast({
      title: "Copied!",
      description: "Personalized message copied to clipboard."
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in zoom-in-95 duration-500">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold">AI Referral Tool</h1>
          <p className="text-muted-foreground">Generate the perfect invite message for your network.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Configure Message</CardTitle>
            <CardDescription>Tailor the message to your target audience.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Platform</Label>
                  <Select 
                    value={formData.platform} 
                    onValueChange={(v) => setFormData({...formData, platform: v})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                      <SelectItem value="Email">Email</SelectItem>
                      <SelectItem value="SMS">SMS</SelectItem>
                      <SelectItem value="Social Media">Social Media</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tone</Label>
                  <Select 
                    value={formData.tone} 
                    onValueChange={(v) => setFormData({...formData, tone: v})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Friendly">Friendly</SelectItem>
                      <SelectItem value="Enthusiastic">Enthusiastic</SelectItem>
                      <SelectItem value="Casual">Casual</SelectItem>
                      <SelectItem value="Formal">Formal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Friend Benefits (optional)</Label>
                <Input 
                  value={formData.friendBenefits}
                  onChange={(e) => setFormData({...formData, friendBenefits: e.target.value})}
                  placeholder="e.g. Free stock, cash bonus..."
                />
              </div>

              <div className="space-y-2">
                <Label>Referrer Benefits (optional)</Label>
                <Input 
                  value={formData.balanceBenefits}
                  onChange={(e) => setFormData({...formData, balanceBenefits: e.target.value})}
                  placeholder="e.g. Help my balance grow..."
                />
              </div>

              <Button type="submit" className="w-full bg-primary" disabled={loading}>
                {loading ? "Thinking..." : "Generate Message"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md overflow-hidden flex flex-col">
          <CardHeader className="bg-secondary/20">
            <CardTitle className="flex items-center gap-2">
              <MessageSquareQuote className="w-5 h-5 text-primary" />
              Generated Invite
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-6 flex flex-col">
            {result ? (
              <div className="flex-1 space-y-4 flex flex-col">
                <div className="flex-1 p-4 bg-background rounded-lg border italic text-sm md:text-base leading-relaxed">
                  {result}
                </div>
                <div className="flex gap-2">
                  <Button onClick={copyResult} className="flex-1">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Text
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => setResult("")}>
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 opacity-50 py-12">
                <Send className="w-12 h-12 text-muted-foreground" />
                <p className="text-sm">Configure and click generate to see your personalized referral message here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
