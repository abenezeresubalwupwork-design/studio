'use server';
/**
 * @fileOverview An AI agent that generates personalized referral messages for users.
 *
 * - generateReferralMessage - A function that handles the referral message generation process.
 * - ReferralMessageGeneratorInput - The input type for the generateReferralMessage function.
 * - ReferralMessageGeneratorOutput - The return type for the generateReferralMessage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ReferralMessageGeneratorInputSchema = z.object({
  userName: z.string().describe("The name of the user sending the referral."),
  referralCode: z.string().describe("The unique referral code for the user."),
  platformPreferences: z.enum(['WhatsApp', 'Email', 'SMS', 'Social Media', 'Other']).optional().describe("The platform where the message will be shared (e.g., WhatsApp, Email, Instagram). This can influence the message's length and tone."),
  tone: z.enum(['Friendly', 'Enthusiastic', 'Formal', 'Persuasive', 'Casual']).optional().describe("The desired tone for the message (e.g., friendly, enthusiastic, formal)."),
  balanceBenefits: z.string().optional().describe("A brief description of any benefits for the referrer related to their account balance."),
  friendBenefits: z.string().optional().describe("A brief description of any benefits for the friend joining the platform."),
});
export type ReferralMessageGeneratorInput = z.infer<typeof ReferralMessageGeneratorInputSchema>;

const ReferralMessageGeneratorOutputSchema = z.object({
  message: z.string().describe("The generated engaging and personalized referral message."),
});
export type ReferralMessageGeneratorOutput = z.infer<typeof ReferralMessageGeneratorOutputSchema>;

export async function generateReferralMessage(input: ReferralMessageGeneratorInput): Promise<ReferralMessageGeneratorOutput> {
  return aiReferralMessageGeneratorFlow(input);
}

const aiReferralMessageGeneratorPrompt = ai.definePrompt({
  name: 'aiReferralMessageGeneratorPrompt',
  input: { schema: ReferralMessageGeneratorInputSchema },
  output: { schema: ReferralMessageGeneratorOutputSchema },
  prompt: `You are an AI assistant designed to help users generate engaging and personalized referral messages for ConnectFunds.
The goal is to encourage their friends to join using their unique referral code.

User's Name: {{{userName}}}
User's Referral Code: {{{referralCode}}}

{{#if platformPreferences}}
Consider the following platform for the message: {{{platformPreferences}}}. Adjust length and style accordingly.
{{/if}}

{{#if tone}}
Adopt a {{{tone}}} tone for the message.
{{/if}}

{{#if balanceBenefits}}
You can mention the following benefit for the referrer related to their balance: {{{balanceBenefits}}}.
{{/if}}

{{#if friendBenefits}}
You can mention the following benefit for the friend: {{{friendBenefits}}}.
{{/if}}

Craft a compelling and personalized referral message. Make sure to clearly include the referral code and encourage the friend to join ConnectFunds. Focus on making the message sound authentic and appealing to potential new users. The message should be ready to be copied and shared.

Generated Message:`,
});

const aiReferralMessageGeneratorFlow = ai.defineFlow(
  {
    name: 'aiReferralMessageGeneratorFlow',
    inputSchema: ReferralMessageGeneratorInputSchema,
    outputSchema: ReferralMessageGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await aiReferralMessageGeneratorPrompt(input);
    return output!;
  }
);
