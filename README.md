# Generative UI AI Tool-Calling Capstone

A production-quality AI application showcasing a complete, animated tool-calling workflow using **Next.js 15, React, TypeScript, Tailwind CSS, Vercel AI SDK, Zod, and Lucide Icons**.

This application streams the generation of tool arguments, presents parameters for inspection, performs secure server-side execution, and renders the result as a custom React component—handling API errors gracefully with a retry mechanism.

---

## 🛠️ Tool Specifications

The application includes two server-side tools defined inside the `src/tools/` directory.

### 1. Website SEO & Metadata Analyzer (`analyzeWebsite`)

*   **Purpose**: Fetches metadata (title, description, tags, headings) from a target website, assesses compliance with search engine best practices, and returns an SEO health scorecard.
*   **Location**: `src/tools/seo-analyzer.ts`
*   **Zod Input Schema**:
    ```typescript
    const seoAnalyzerSchema = z.object({
      url: z.string().url().describe('The absolute URL of the website to analyze, starting with http:// or https://.'),
      depth: z.enum(['shallow', 'deep']).optional().default('shallow').describe('Analysis depth. Deep performs multi-page structural analysis.')
    });
    ```
*   **TypeScript Return Type**:
    ```typescript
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
        headingCount: { h1: number; h2: number; h3: number };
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
    ```
*   **Example Input**:
    ```json
    {
      "url": "https://vercel.com",
      "depth": "shallow"
    }
    ```
*   **Example Output**:
    ```json
    {
      "url": "https://vercel.com",
      "meta": {
        "title": "Vercel: Build and deploy the global experience · Vercel",
        "description": "Vercel’s frontend cloud gives developer teams the frameworks, workflows, and infrastructure to build a faster, more secure Web.",
        "ogImage": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
        "keywords": ["vercel", "nextjs", "cloud", "hosting", "frontend"]
      },
      "stats": {
        "wordCount": 1850,
        "headingCount": { "h1": 1, "h2": 8, "h3": 24 },
        "loadTimeMs": 142
      },
      "score": 95,
      "issues": [
        { "type": "info", "message": "OpenGraph preview image detected. Social card rendering is active." }
      ],
      "preview": {
        "googleSnippet": "Vercel: Build and deploy the global experience · Vercel\nhttps://vercel.com\nVercel’s frontend cloud gives developer teams the frameworks...",
        "facebookTitle": "Vercel: Build and deploy the global experience · Vercel"
      }
    }
    ```

---

### 2. Enterprise Lead Scorer (`scoreLead`)

*   **Purpose**: Scores an incoming sales lead by cross-referencing corporate domain authority, company employee headcount size, project technical description, and budget constraints.
*   **Location**: `src/tools/lead-scorer.ts`
*   **Zod Input Schema**:
    ```typescript
    const leadScorerSchema = z.object({
      email: z.string().email().describe('The professional email address of the lead.'),
      companySize: z.enum(['1-10', '11-50', '51-200', '201-1000', '1000+']).describe('The approximate employee headcount of the company.'),
      useCase: z.string().min(10).describe('Brief explanation of their use case, technical requirements, and target goals.'),
      estimatedBudget: z.number().optional().describe('Expected annual project budget in USD.')
    });
    ```
*   **TypeScript Return Type**:
    ```typescript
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
    ```
*   **Example Input**:
    ```json
    {
      "email": "partner@stripe.com",
      "companySize": "1000+",
      "useCase": "Interested in deploying AI agent workflows for automated customer success triage and code correction.",
      "estimatedBudget": 120000
    }
    ```
*   **Example Output**:
    ```json
    {
      "score": 100,
      "fitRating": "Excellent",
      "priorityTier": "P0",
      "insights": [
        "Legitimate corporate domain detected: \"stripe.com\".",
        "Enterprise-scale organization. High potential for wide roll-out and premium seat counts.",
        "Significant budget declared: $120,000/yr. Highly valuable account opportunity."
      ],
      "enrichment": {
        "domain": "stripe.com",
        "estimatedRevenue": "$500M+",
        "industry": "Enterprise Solutions"
      },
      "recommendedActions": [
        "Assign direct senior Account Executive (AE) immediately.",
        "Schedule VIP sales onboarding and solution architect consultation.",
        "Send custom commercial proposal with bulk volume discounts."
      ]
    }
    ```

---

## 🎨 UI Tool Lifecycle States

The UI handles transitions using a 200ms crossfade animation powered by Framer Motion:

1.  **Input Streaming**: Displays a skeleton loader card with a pulse animation while the AI models stream the tool arguments block-by-block.
2.  **Input Available**: Displays a structured configuration card containing the finalized tool arguments, accompanied by a server activity loader spinner ("Waiting for server...").
3.  **Output Available**: Replaces the loading card with a custom React element. Includes an interactive SVG circular score gauge, search engine list preview, company tags, and action item checkboards.
4.  **Output Error**: Renders a styled alert card indicating the breakdown reason (database offline, crawlers refused) with a working **Retry** button that re-triggers the LLM generation flow.

---

## ⚙️ Running Locally

### Prerequisites
*   Node.js 18+
*   npm

### Installation
1.  Navigate to the directory:
    ```bash
    cd C:\Users\kamna\.gemini\antigravity\scratch\ai-tool-calling-capstone
    ```
2.  Install dependencies (already complete):
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

### Environment Setup (Optional)
Create a `.env.local` file in the root folder:
```env
GOOGLE_GENERATIVE_AI_API_KEY=your-api-key-here
```
*If no API key is specified, the application automatically runs in a highly sophisticated **Simulator Mode** that streams compliant SSE lines and runs the real server actions, allowing the application to be fully tested immediately without third-party dependencies.*
