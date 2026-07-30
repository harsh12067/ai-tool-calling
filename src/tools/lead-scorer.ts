import { z } from 'zod';
import { LeadScoringResult } from '../types';

export const leadScorerSchema = z.object({
  email: z.string().email().describe('The professional email address of the lead.'),
  companySize: z.enum(['1-10', '11-50', '51-200', '201-1000', '1000+']).describe('The approximate employee headcount of the company.'),
  useCase: z.string().min(10).describe('Brief explanation of their use case, technical requirements, and target goals.'),
  estimatedBudget: z.number().optional().describe('Expected annual project budget in USD.')
});

export type LeadScorerInput = z.infer<typeof leadScorerSchema>;

export async function scoreLeadAction(input: LeadScorerInput): Promise<LeadScoringResult> {
  const { email, companySize, useCase, estimatedBudget } = input;

  // Artificial delay so the user can appreciate the "Input Available" / "Waiting for server" state
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Trigger error state for testing
  if (email.includes('error') || email.includes('fail') || (estimatedBudget && estimatedBudget < 0)) {
    throw new Error(`Enterprise database query failed. Connection string 'pg://sales_prod' refused request from IP '10.0.4.15'.`);
  }

  // Extract domain info
  const domain = email.split('@')[1] || 'unknown.com';
  const isGeneric = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com'].includes(domain.toLowerCase());

  let score = 50;
  const insights: string[] = [];
  const recommendedActions: string[] = [];

  // 1. Evaluate domain and business email legitimacy
  if (isGeneric) {
    score -= 15;
    insights.push('Lead submitted using a personal email address rather than a corporate domain.');
    recommendedActions.push('Send an automated message requesting a corporate email address to verify identity.');
  } else {
    score += 15;
    insights.push(`Legitimate corporate domain detected: "${domain}".`);
    recommendedActions.push('Perform LinkedIn search for lead profile and connection pathways.');
  }

  // 2. Evaluate company size
  let industry = 'Software & Technology';
  let estimatedRevenue = '$2.4M - $10M';
  
  if (companySize === '1000+') {
    score += 25;
    estimatedRevenue = '$500M+';
    industry = 'Enterprise Solutions';
    insights.push('Enterprise-scale organization. High potential for wide roll-out and premium seat counts.');
    recommendedActions.push('Assign direct senior Account Executive (AE) immediately.');
  } else if (companySize === '201-1000') {
    score += 20;
    estimatedRevenue = '$50M - $250M';
    insights.push('Mid-market enterprise with significant team size. Fits target sweet spot.');
    recommendedActions.push('Enroll in product demonstration sequence.');
  } else if (companySize === '51-200') {
    score += 10;
    estimatedRevenue = '$10M - $50M';
    insights.push('Growth-stage business. High potential for expansion, but budget might be resource-constrained.');
    recommendedActions.push('Trigger standard qualification call (BDR).');
  } else if (companySize === '11-50') {
    score += 0;
    estimatedRevenue = '$1M - $5M';
    insights.push('Small business. Recommended self-serve onboarding, unless high budget is declared.');
    recommendedActions.push('Provide documentation and automated walkthrough guides.');
  } else {
    score -= 10;
    estimatedRevenue = '<$1M';
    insights.push('Micro-startup/individual developer. Standard self-serve pathway.');
    recommendedActions.push('Redirect to developer free tier and community Discord.');
  }

  // 3. Evaluate Budget
  if (estimatedBudget) {
    if (estimatedBudget >= 100000) {
      score += 25;
      insights.push(`Significant budget declared: $${estimatedBudget.toLocaleString()}/yr. Highly valuable account opportunity.`);
      recommendedActions.push('Schedule VIP sales onboarding and solution architect consultation.');
    } else if (estimatedBudget >= 25000) {
      score += 15;
      insights.push(`Healthy budget: $${estimatedBudget.toLocaleString()}/yr. Meets enterprise pricing entry limits.`);
      recommendedActions.push('Send custom commercial proposal with bulk volume discounts.');
    } else if (estimatedBudget >= 5000) {
      score += 5;
      insights.push(`Standard budget: $${estimatedBudget.toLocaleString()}/yr. Suitable for basic team plans.`);
    } else {
      score -= 10;
      insights.push(`Low budget: $${estimatedBudget.toLocaleString()}/yr. Standard tier fits best.`);
    }
  } else {
    insights.push('No budget declared. Need clarification during intro call.');
  }

  // 4. Evaluate use-case depth
  const lowerCase = useCase.toLowerCase();
  if (lowerCase.includes('ai') || lowerCase.includes('llm') || lowerCase.includes('copilot') || lowerCase.includes('assistant')) {
    score += 10;
    insights.push('High-affinity use case: AI agent integration aligned with core products.');
  }
  
  if (lowerCase.includes('scale') || lowerCase.includes('production') || lowerCase.includes('security') || lowerCase.includes('enterprise')) {
    score += 5;
    insights.push('Targeting enterprise production readiness, reliability, or security requirements.');
  }

  // Determine fit rating and priority
  let fitRating: 'Excellent' | 'Good' | 'Medium' | 'Poor' = 'Medium';
  let priorityTier: 'P0' | 'P1' | 'P2' | 'P3' = 'P2';

  // Cap score
  const finalScore = Math.min(100, Math.max(0, score));

  if (finalScore >= 85) {
    fitRating = 'Excellent';
    priorityTier = 'P0';
  } else if (finalScore >= 65) {
    fitRating = 'Good';
    priorityTier = 'P1';
  } else if (finalScore >= 45) {
    fitRating = 'Medium';
    priorityTier = 'P2';
  } else {
    fitRating = 'Poor';
    priorityTier = 'P3';
  }

  return {
    score: finalScore,
    fitRating,
    priorityTier,
    insights,
    enrichment: {
      domain,
      estimatedRevenue,
      industry
    },
    recommendedActions
  };
}
