export interface SeoAnalysisResult {
  url: string;
  meta: {
    title?: string;
    description?: string;
    ogImage?: string;
    keywords?: string[];
  };
  stats: {
    wordCount: number;
    headingCount: {
      h1: number;
      h2: number;
      h3: number;
    };
    loadTimeMs: number;
  };
  score: number; // 0 to 100
  issues: Array<{
    type: 'error' | 'warning' | 'info';
    message: string;
  }>;
  preview: {
    googleSnippet: string;
    facebookTitle: string;
  };
}

export interface LeadScoringResult {
  score: number; // 0 to 100
  fitRating: 'Excellent' | 'Good' | 'Medium' | 'Poor';
  priorityTier: 'P0' | 'P1' | 'P2' | 'P3';
  insights: string[];
  enrichment: {
    domain: string;
    estimatedRevenue: string;
    industry: string;
  };
  recommendedActions: string[];
}

export interface ToolErrorResponse {
  success: false;
  error: string;
}
